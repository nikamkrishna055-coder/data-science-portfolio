import PageHeader from "@/components/PageHeader";
import AccessibleDisclosure from "@/components/playground/AccessibleDisclosure";
import AccessibleModal from "@/components/playground/AccessibleModal";
import AccessibleTabs from "@/components/playground/AccessibleTabs";
import ShadcnComparison from "@/components/playground/ShadcnComparison";
import { BrainCircuit, Code2, FolderGit2, Layers } from "lucide-react";

const playgroundSections = [
  {
    title: "Accessible Modal Dialog",
    description:
      "A custom modal dialog built from scratch with keyboard support and focus management.",
    icon: Code2,
  },
  {
    title: "Accessible Tabs",
    description: "Keyboard accessible tabs built without any UI library.",
    icon: Layers,
  },
  {
    title: "Accessible Disclosure",
    description:
      "An expandable disclosure component with proper ARIA attributes.",
    icon: BrainCircuit,
  },
  {
    title: "shadcn/ui Comparison",
    description:
      "Comparison between my custom components and generated shadcn components.",
    icon: FolderGit2,
  },
];

export default function PlaygroundPage() {
  return (
    <div className="space-y-12 py-4">
      <PageHeader
        badge="Accessibility Lab"
        title="Accessible Components Playground"
        description="This page demonstrates manually built accessible React components following WAI-ARIA Authoring Practices."
      />

      <div className="space-y-8">
        {playgroundSections.map((section) => {
          const Icon = section.icon;
          const isDisclosure = section.title === "Accessible Disclosure";
          const isModal = section.title === "Accessible Modal Dialog";
          const isTabs = section.title === "Accessible Tabs";
          const isShadcn = section.title === "shadcn/ui Comparison";

          return (
            <section
              key={section.title}
              className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6 sm:p-8 backdrop-blur-xl space-y-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-cyan-400">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {section.title}
                  </h2>
                  <p className="max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-base">
                    {section.description}
                  </p>
                </div>
              </div>

              {isModal ? (
                <div className="flex items-start">
                  <AccessibleModal />
                </div>
              ) : isTabs ? (
                <div className="flex items-start">
                  <AccessibleTabs />
                </div>
              ) : isDisclosure ? (
                <div className="flex items-start">
                  <AccessibleDisclosure
                    heading="What makes a component accessible?"
                    content="An accessible component uses semantic HTML, correct ARIA attributes, predictable keyboard interaction, visible focus states, and clear labels so it can be operated by users with different abilities and assistive technologies."
                  />
                </div>
              ) : isShadcn ? (
                <ShadcnComparison />
              ) : (
                <div className="min-h-64 rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/40" />
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
