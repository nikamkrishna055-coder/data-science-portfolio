# Accessibility Review

A professional comparison of manually built WAI-ARIA components versus shadcn/ui
generated components, built during the FlyRank AI Internship portfolio project.

---

## Accessible Disclosure

### What I Implemented

- Native `<button>` element with `aria-expanded` reflecting the correct boolean
  state and `aria-controls` pointing to the content panel's `id`.
- Content hidden using the HTML `hidden` attribute — semantically correct and
  read correctly by screen readers without needing `display: none` hacks.
- A rotating chevron SVG icon with `aria-hidden="true"` so assistive technology
  ignores the decorative element.
- Scoped `:focus-visible` styles via an injected `<style>` tag to avoid polluting
  global CSS.
- `Enter` and `Space` keyboard activation via native `<button>` behavior — no
  manual `onKeyDown` needed.

### What shadcn Handles Better

shadcn does not currently ship a Disclosure primitive. For this pattern, Base UI
would provide a `Collapsible` component that wraps Radix's `@radix-ui/react-collapsible`
under the hood, which adds:

- **Animation state via data attributes** (`data-state="open"` / `"closed"`) that
  enable CSS-transition-driven animations without JavaScript-measured heights.
- **Unmount on close** — the library optionally removes the panel from the DOM
  entirely to save memory, rather than relying on `hidden`.
- **Polymorphic rendering** via the `asChild` prop, allowing any element to act
  as the trigger without wrapping markup.

---

## Accessible Modal

### Focus Trapping

**Handmade:** I queried all focusable elements with a CSS selector string and
manually cycled between first and last on `Tab` / `Shift+Tab` using a
`handleTabKey` handler on the overlay `<div>`. This works but is brittle — it
misses dynamically inserted focusable children and elements inside Shadow DOM.

**shadcn / Base UI:** Focus trap is handled internally by the `Dialog.Popup`
primitive using a dedicated focus-scope algorithm that is continuously
re-evaluated, covering dynamic content and iframes.

### Escape Key

**Handmade:** A `document.addEventListener('keydown', ...)` listener attached
and cleaned up via `useEffect`. Correct, but the cleanup timing during React
strict-mode double-invocation requires care.

**shadcn / Base UI:** The primitive handles `Escape` natively in its internal
event system, with proper propagation stopping so nested dialogs close one
at a time rather than all at once.

### Focus Restoration

**Handmade:** `requestAnimationFrame(() => triggerRef.current?.focus())` called
after `setIsOpen(false)`. Works reliably in practice, but using `rAF` is a
workaround for React's asynchronous state batching.

**shadcn / Base UI:** The library stores a reference to the previously focused
element before the dialog opens and restores it synchronously after the exit
animation completes, avoiding any race condition with transitions.

### Overlay Handling

**Handmade:** Click-outside detection via `e.target === overlayRef.current` on
the overlay div. This fails if the click lands on a child that happens to be
as tall as the overlay.

**shadcn / Base UI:** Uses `Dialog.Backdrop` with pointer-event interception that
correctly ignores clicks that begin inside the panel and end outside it (drag
selection behaviour).

### Animations

**Handmade:** Tailwind's `animate-in fade-in zoom-in-95` utility classes.
The exit animation does not play — the component unmounts instantly.

**shadcn / Base UI:** `data-open` / `data-closed` data attributes trigger
CSS animations for both enter *and* exit transitions, so the overlay and panel
fade out gracefully before unmounting.

---

## Accessible Tabs

### Keyboard Navigation

**Handmade:** Custom `onKeyDown` handler supporting `ArrowLeft`, `ArrowRight`,
`Home`, and `End`, with `useRef` to imperatively call `.focus()`. Activation
follows focus (select-on-focus pattern) as required by WAI-ARIA 1.2 for tabs.

**shadcn / Base UI:** Identical behaviour, but the library also handles
`orientation="vertical"` switching `ArrowUp` / `ArrowDown` for vertical tab
lists — something my implementation omits.

### ARIA Roles

**Handmade:** `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`,
`aria-controls`, and `aria-labelledby` all wired manually. Correct, but every
attribute must be tracked by the developer.

**shadcn / Base UI:** All ARIA relationships are derived automatically from the
component tree structure — no manual `id` wiring required.

### Tab Activation

**Handmade:** Tab becomes active on click or on keyboard focus (correct for the
WAI-ARIA "automatic activation" pattern). Roving `tabIndex` (`0` on active,
`-1` on others) implemented correctly.

**shadcn / Base UI:** Supports both automatic and manual activation modes via a
prop, giving developers flexibility the handmade version lacks.

---

## What I Missed

Five meaningful improvements that shadcn / Base UI implements better than my
handmade versions:

1. **Exit animations** — My components unmount instantly. Base UI plays the
   closing animation before removing the element from the DOM, which is far
   more polished and less jarring for motion-sensitive users.

2. **Nested dialog support** — `Escape` in my modal closes everything that
   listens on `document`. Base UI tracks a stack of open dialogs and closes
   only the top-most one per key press.

3. **Dynamic focus trap recomputation** — My focus trap is computed once at
   `keydown` time. If a button is dynamically disabled mid-session, the trap
   breaks. Base UI continuously monitors the DOM.

4. **Vertical tab orientation** — My `AccessibleTabs` only handles horizontal
   navigation (`ArrowLeft` / `ArrowRight`). WAI-ARIA also specifies vertical
   tabs using `ArrowUp` / `ArrowDown`, which Base UI supports natively.

5. **`inert` attribute support** — Modern accessible dialogs use the HTML
   `inert` attribute on background content to prevent mouse, keyboard, and
   assistive-technology interaction outside the modal. My implementation
   does not apply `inert`, meaning a screen reader user could still navigate
   outside the dialog with their virtual cursor.

---

## Lessons Learned

Building accessible components from scratch before adopting a UI library was one
of the most instructive decisions I made during this internship project. The
exercise forced me to understand *why* each ARIA attribute exists, not just
*which* attribute to copy from documentation.

Writing `aria-expanded`, `aria-controls`, `aria-selected`, `aria-modal`, and
`aria-labelledby` by hand made their relationships concrete. I understand now
that these attributes form a contract between the component and the browser's
accessibility tree — a contract that breaks silently if any link in the chain is
wrong. No type-checker catches a mismatched `aria-controls` ID.

The focus trap implementation was the most humbling part. My first version worked
perfectly with a mouse and a keyboard, but I had not considered drag-selection
edge cases, Shadow DOM elements, dynamically inserted content, or nested dialogs.
What feels like a solved problem in a WCAG checklist turns out to be a genuinely
hard engineering challenge. Base UI's implementation spans hundreds of lines of
carefully tested code for a feature my version covered in twenty.

This experience reframed how I think about UI libraries. shadcn/ui is not a
shortcut that avoids learning accessibility — it is the packaging of that
learning at scale. Using it responsibly means understanding the WAI-ARIA patterns
it implements so you can override, extend, and debug it when the defaults do not
fit your use case. Developers who reach for a library without understanding the
underlying patterns will struggle the moment they need to customize behaviour or
diagnose a screen-reader bug in production.

The handmade components in this playground are intentionally kept alongside the
shadcn versions as a reference. They demonstrate that accessibility is achievable
without a library, and they make the value of the library legible by contrast.
For a production application, I would use shadcn as the foundation — but I would
never have understood its value without building the alternatives first.

---

*Last updated: August 2026 — FlyRank AI Internship Portfolio*
