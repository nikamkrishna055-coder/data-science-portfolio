# Accessibility Assignment Notes

**Project:** Data Science & AI Portfolio — Accessibility Playground
**Stack:** Next.js 16 · TypeScript · React · Tailwind CSS · shadcn/ui (Base UI)

---

## Components Built Manually

### Accessible Modal Dialog

The modal was built entirely from scratch using `useState`, `useRef`, and `useEffect`.
A full-screen overlay with `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, and
`aria-describedby` was rendered via a React portal into `document.body`. A focus trap
was implemented manually by querying all focusable elements on `keydown` and cycling
through them on `Tab` / `Shift+Tab`. The `Escape` key was handled via a
`document.addEventListener` cleaned up in the `useEffect` return. Focus was restored
to the original trigger element using `requestAnimationFrame` after the dialog closed.
The overlay click-to-close was wired to `e.target === overlayRef.current`.

### Accessible Tabs

Built with `useState` for active tab tracking and `useRef` for imperative focus control.
The tab list carries `role="tablist"` and each button carries `role="tab"`,
`aria-selected`, `aria-controls`, and `id`. Each panel carries `role="tabpanel"`,
`aria-labelledby`, and `tabIndex={0}`. A roving `tabIndex` pattern was applied —
the active tab is `tabIndex={0}` and all others are `tabIndex={-1}`. Keyboard
navigation was implemented via `onKeyDown` handling `ArrowLeft`, `ArrowRight`,
`Home`, and `End`, calling `.focus()` imperatively via `useRef` on each tab button.

### Accessible Disclosure

Implemented with a single native `<button>` element and `useState`. The button carries
`aria-expanded` (boolean) and `aria-controls` pointing to the disclosure panel's `id`.
The panel uses the HTML `hidden` attribute when collapsed — semantically correct and
naturally hidden from assistive technology. A decorative chevron SVG rotates via a
CSS transform on the button's data attribute. All keyboard interaction (`Enter` and
`Space`) works natively through the `<button>` element without any custom event
handlers. Focus styles were scoped using an injected `<style>` tag with
`:focus-visible` to avoid polluting global CSS.

---

## shadcn/ui Components

shadcn/ui generates components built on top of **Base UI** (`@base-ui-components/react`),
a low-level unstyled primitive library. The generated `Dialog` uses
`DialogPrimitive.Root`, `DialogPrimitive.Trigger`, `DialogPrimitive.Backdrop`, and
`DialogPrimitive.Popup` — all managing their own internal ARIA state, portal rendering,
and event handling. The generated `Tabs` uses `TabsPrimitive.Root`, `TabsPrimitive.List`,
`TabsPrimitive.Tab`, and `TabsPrimitive.Panel`, which derive ARIA relationships from the
component tree structure automatically.

Both components expose their state via `data-open` / `data-closed` / `data-active`
attributes, enabling CSS-only enter and exit animations without JavaScript-measured
heights or timeouts. The developer's job is limited to styling — all interactive
behaviour, accessibility, and keyboard handling is provided by the library.

---

## What shadcn Handles Better

1. **Focus trapping** — Base UI uses a continuously re-evaluated focus scope algorithm
   that handles dynamically inserted content, disabled elements, and Shadow DOM.
   The handmade version queries focusable elements once at `keydown` time, which breaks
   if the DOM changes mid-session.

2. **Keyboard navigation** — The shadcn `Tabs` component supports both horizontal and
   vertical orientation via a single prop (`orientation="vertical"`), switching between
   `ArrowLeft`/`ArrowRight` and `ArrowUp`/`ArrowDown` automatically. The handmade
   version only handles horizontal navigation.

3. **ARIA attribute wiring** — All `id`, `aria-controls`, `aria-labelledby`, and
   `aria-describedby` relationships in shadcn components are derived automatically from
   the component tree. In the handmade versions, every relationship must be wired
   manually with matching string IDs — a silent bug if any ID mismatches.

4. **Exit animations** — shadcn Dialog plays a CSS animation on close (`data-closed:
   animate-out`) before unmounting the element. The handmade modal unmounts instantly,
   giving no visual feedback to the user that the dialog is dismissing.

5. **`inert` attribute support** — Modern accessible dialogs should apply the HTML
   `inert` attribute to background content, preventing mouse, keyboard, and
   screen-reader interaction outside the modal entirely. The handmade implementation
   does not apply `inert`, meaning a screen-reader user can still navigate outside
   the open dialog with their virtual cursor.

6. **Nested dialog Escape handling** — Base UI tracks a stack of open dialogs and
   closes only the top-most one per `Escape` press. A `document.addEventListener`
   approach (as used in the handmade modal) would close all open dialogs simultaneously.

---

## Lessons Learned

- **ARIA attributes are a contract, not cosmetics.** `aria-controls`, `aria-labelledby`,
  and `aria-describedby` create explicit relationships in the browser's accessibility
  tree. A mismatched `id` breaks the contract silently — no TypeScript error, no
  console warning, just a broken experience for screen-reader users.

- **Native HTML elements are your first tool.** Using `<button>` for the disclosure
  trigger gave `Enter`, `Space`, and focus management for free. Reaching for a `<div>`
  with `onClick` would have required re-implementing all of that manually.

- **Focus trapping is harder than it looks.** A working implementation must handle
  Tab, Shift+Tab, dynamically disabled elements, dynamically inserted children,
  iframes, and Shadow DOM. What fits in twenty lines of code in a demo breaks in
  dozens of real-world edge cases.

- **The `hidden` attribute is semantically superior to `display: none`.** Content
  with the `hidden` attribute is correctly excluded from the accessibility tree.
  Manually toggling `display: none` via a class requires additional `aria-hidden`
  attributes to achieve the same result.

- **Roving `tabIndex` is the correct tab pattern.** A tab component must keep only
  the active tab at `tabIndex={0}` and all others at `tabIndex={-1}`. Using
  `tabIndex={0}` on all tabs breaks arrow-key navigation expectations.

- **UI libraries encode years of accessibility engineering.** shadcn/ui is not a
  shortcut — it is the packaging of hundreds of test cases, screen-reader audits, and
  browser quirk workarounds. Using it responsibly means understanding what it provides,
  not just copying its JSX.

- **Building from scratch first is the right learning sequence.** Manually implementing
  ARIA patterns makes the value of a library legible by contrast. Developers who skip
  this step cannot diagnose bugs, override behaviour correctly, or evaluate whether
  a library actually meets WCAG requirements.

- **`color-scheme: dark` matters for system UI.** Setting `color-scheme: dark` on
  `<html>` ensures that browser-native elements (scrollbars, form controls, date
  pickers) also render in dark mode — not just the custom-styled ones.

- **Hydration errors expose invalid HTML.** The `<button> cannot be a descendant of
  <button>` error encountered in this project was caused by placing a `<button>` inside
  a `DialogTrigger` that already renders as a button. React's hydration validation
  acted as an accessibility linter — invalid HTML structure cannot be hidden behind
  client-only rendering.

- **Accessibility is an engineering discipline, not a checklist.** WCAG compliance
  requires testing with real assistive technologies (NVDA, JAWS, VoiceOver) across
  multiple browsers. Attribute presence alone does not guarantee a usable experience.

---

*Last updated: August 2026 — FlyRank AI Internship Portfolio*
