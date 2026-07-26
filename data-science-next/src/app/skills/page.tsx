import PageHeader from "@/components/PageHeader";
import { SKILL_CATEGORIES } from "@/lib/utils";
import { BrainCircuit, Database, BarChart3, Wrench, CheckCircle2 } from "lucide-react";

export default function SkillsPage() {
  const categoryIconMap = {
    "Data Science & Machine Learning": BrainCircuit,
    "Databases & Data Processing": Database,
    "Data Visualization & Web Apps": BarChart3,
    "Developer Tools & Workflow": Wrench,
  };

  return (
    <div className="space-y-12 py-4">
      <PageHeader
        badge="Tech Stack"
        title="Technical Skills & Proficiencies"
        description="A detailed breakdown of programming languages, machine learning frameworks, data visualization tools, and modern web developer toolkits."
      />

      {/* Skill Categories Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => {
          const Icon = categoryIconMap[category.title as keyof typeof categoryIconMap] || BrainCircuit;

          return (
            <div
              key={category.title}
              className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6 sm:p-8 backdrop-blur-xl space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/30 p-3 text-cyan-400">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  <p className="text-xs text-slate-400">{category.description}</p>
                </div>
              </div>

              {/* Skills Progress Bars */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-200 flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                        {skill.name}
                      </span>
                      <span className="font-mono text-cyan-400">{skill.badge || `${skill.level}%`}</span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900 border border-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
