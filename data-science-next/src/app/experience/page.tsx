import PageHeader from "@/components/PageHeader";
import { EXPERIENCE_ITEMS } from "@/lib/utils";
import { Briefcase, Calendar, GraduationCap, CheckCircle2 } from "lucide-react";

export default function ExperiencePage() {
  return (
    <div className="space-y-12 py-4">
      <PageHeader
        badge="Career & Learning Journey"
        title="Experience & Academic Milestones"
        description="A vertical timeline of professional internships, academic credentials, hands-on training, and key data science accomplishments."
      />

      {/* Vertical Timeline Container */}
      <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-6 space-y-12 pl-6 sm:pl-8">
        {EXPERIENCE_ITEMS.map((item) => {
          const isInternship = item.type === "Internship";

          return (
            <div key={item.id} className="relative group">
              {/* Timeline Dot Icon */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 ${
                  isInternship
                    ? "bg-gradient-to-tr from-indigo-600 to-cyan-400 text-white shadow-lg shadow-indigo-500/30"
                    : "bg-slate-900 text-slate-400"
                }`}
              >
                {isInternship ? (
                  <Briefcase className="h-4 w-4" />
                ) : (
                  <GraduationCap className="h-4 w-4" />
                )}
              </div>

              {/* Card Container */}
              <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6 sm:p-8 backdrop-blur-xl space-y-4 transition-all duration-300 group-hover:border-indigo-500/40 group-hover:shadow-2xl group-hover:shadow-indigo-500/10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                  <div>
                    <span className="inline-block rounded-md bg-indigo-500/10 border border-indigo-500/30 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
                      {item.type}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">{item.role}</h3>
                    <p className="text-xs font-semibold text-indigo-400">{item.company}</p>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 font-mono text-xs font-medium text-slate-400 border border-slate-800">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                    Key Achievements
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {item.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[10px] font-mono font-medium text-slate-400 border border-slate-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
