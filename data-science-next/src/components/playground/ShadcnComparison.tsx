"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

/* ------------------------------------------------------------------ */
/*  Card 1 — shadcn Dialog                                              */
/* ------------------------------------------------------------------ */

function ShadcnDialogCard() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-5 backdrop-blur-xl">
      {/* Card header */}
      <div className="space-y-1">
        <h3 className="text-lg font-bold tracking-tight text-white">
          shadcn Dialog
        </h3>
        <p className="text-sm text-slate-400">
          Generated via{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-400">
            npx shadcn add dialog
          </code>
          , powered by Base UI primitives.
        </p>
      </div>

      {/* Trigger */}
      <Dialog>
        <DialogTrigger
          className="
            inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
            text-sm font-semibold text-slate-950
            bg-gradient-to-r from-cyan-400 to-indigo-400
            hover:from-cyan-300 hover:to-indigo-300
            shadow-[0_0_20px_-6px_rgba(6,182,212,0.5)]
            hover:shadow-[0_0_28px_-4px_rgba(6,182,212,0.75)]
            transition-all duration-200
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-cyan-500 focus-visible:ring-offset-2
            focus-visible:ring-offset-slate-900
          "
        >
          Open shadcn Dialog
        </DialogTrigger>

        <DialogContent
          className="
            border border-slate-700/60
            bg-slate-900 text-white
            shadow-[0_0_40px_-8px_rgba(6,182,212,0.3),0_20px_60px_-20px_rgba(0,0,0,0.8)]
            sm:max-w-md rounded-2xl
          "
        >
          {/* Cyan accent line */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent"
          />

          <DialogHeader>
            <DialogTitle className="text-base font-bold text-white">
              shadcn Accessible Dialog
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-slate-400">
              This dialog is generated using shadcn/ui and already includes
              accessibility best practices.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 pt-2">
            <button
              type="button"
              className="
                px-4 py-2 rounded-lg text-sm font-medium
                text-slate-300 hover:text-white
                bg-slate-800 hover:bg-slate-700
                border border-slate-700 hover:border-slate-500
                transition-all duration-150
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-cyan-500 focus-visible:ring-offset-2
                focus-visible:ring-offset-slate-900
              "
            >
              Cancel
            </button>
            <button
              type="button"
              className="
                px-4 py-2 rounded-lg text-sm font-semibold
                text-slate-950 bg-cyan-400 hover:bg-cyan-300
                shadow-[0_0_16px_-4px_rgba(6,182,212,0.6)]
                transition-all duration-150
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-cyan-500 focus-visible:ring-offset-2
                focus-visible:ring-offset-slate-900
              "
            >
              Continue
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Card 2 — shadcn Tabs                                                */
/* ------------------------------------------------------------------ */

function ShadcnTabsCard() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-5 backdrop-blur-xl">
      {/* Card header */}
      <div className="space-y-1">
        <h3 className="text-lg font-bold tracking-tight text-white">
          shadcn Tabs
        </h3>
        <p className="text-sm text-slate-400">
          Generated via{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-400">
            npx shadcn add tabs
          </code>
          , powered by Base UI primitives.
        </p>
      </div>

      {/* Tabs component */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList
          className="
            w-full h-auto rounded-xl border border-slate-800
            bg-slate-950/70 p-1.5 gap-1
          "
        >
          {[
            { value: "overview", label: "Overview" },
            { value: "accessibility", label: "Accessibility" },
            { value: "keyboard", label: "Keyboard" },
          ].map(({ value, label }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="
                flex-1 h-auto rounded-lg px-4 py-2 text-sm font-medium
                text-slate-400 hover:text-slate-200
                transition-all duration-200
                data-active:bg-slate-800 data-active:text-white
                data-active:shadow-[0_0_18px_-4px_rgba(6,182,212,0.4)]
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-cyan-500
                focus-visible:ring-offset-slate-950
              "
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent
          value="overview"
          className="
            mt-3 rounded-xl border border-slate-800/80
            bg-slate-950/40 px-5 py-4 text-sm leading-relaxed text-slate-300
          "
        >
          shadcn/ui Tabs are built on Base UI primitives and handle all ARIA
          roles, keyboard navigation, and roving tabIndex automatically — no
          manual wiring required.
        </TabsContent>

        <TabsContent
          value="accessibility"
          className="
            mt-3 rounded-xl border border-slate-800/80
            bg-slate-950/40 px-5 py-4 text-sm leading-relaxed text-slate-300
          "
        >
          The component automatically applies{" "}
          <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-xs text-cyan-300">
            role=&quot;tablist&quot;
          </code>
          ,{" "}
          <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-xs text-cyan-300">
            role=&quot;tab&quot;
          </code>
          , and{" "}
          <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-xs text-cyan-300">
            role=&quot;tabpanel&quot;
          </code>{" "}
          from the component tree structure — no manual id wiring required.
        </TabsContent>

        <TabsContent
          value="keyboard"
          className="
            mt-3 rounded-xl border border-slate-800/80
            bg-slate-950/40 px-5 py-4 text-sm leading-relaxed text-slate-300
          "
        >
          Arrow keys, Home, End, and vertical orientation are all handled
          internally by Base UI. This contrasts with the handmade version above,
          where every key event is wired manually via{" "}
          <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-xs text-cyan-300">
            onKeyDown
          </code>
          .
        </TabsContent>
      </Tabs>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Exported section                                                     */
/* ------------------------------------------------------------------ */

export default function ShadcnComparison() {
  return (
    <section className="rounded-3xl border border-indigo-500/20 bg-slate-950/60 p-6 sm:p-8 backdrop-blur-xl space-y-8">
      {/* Section header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
          shadcn/ui
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          shadcn/ui Component Comparison
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-base">
          The same components implemented using shadcn/ui for comparison.
        </p>
      </div>

      {/* Two cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ShadcnDialogCard />
        <ShadcnTabsCard />
      </div>
    </section>
  );
}
