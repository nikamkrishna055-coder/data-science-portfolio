import { Project } from "@/types";
import { ExternalLink, Cpu, Database } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/40 hover:bg-slate-900/90 hover:shadow-2xl hover:shadow-indigo-500/10">
      <div className="space-y-4">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-indigo-500/10 border border-indigo-500/30 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-300">
            {project.category}
          </span>
          <div className="flex items-center gap-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-mono font-bold text-emerald-400">
            <span>{project.metric}:</span>
            <span>{project.metricValue}</span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Algorithm & Dataset details */}
        <div className="grid grid-cols-1 gap-2 pt-2 text-xs font-mono text-slate-300 sm:grid-cols-2">
          <div className="flex items-center gap-2 rounded-lg bg-slate-950/60 p-2.5 border border-slate-800/80">
            <Cpu className="h-4 w-4 text-indigo-400 shrink-0" />
            <div className="overflow-hidden">
              <span className="block text-[10px] text-slate-500 uppercase">Algorithm</span>
              <span className="truncate block text-slate-300 font-semibold">{project.algorithm}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-slate-950/60 p-2.5 border border-slate-800/80">
            <Database className="h-4 w-4 text-cyan-400 shrink-0" />
            <div className="overflow-hidden">
              <span className="block text-[10px] text-slate-500 uppercase">Dataset</span>
              <span className="truncate block text-slate-300 font-semibold">{project.dataset}</span>
            </div>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-800/80 px-2.5 py-0.5 text-[10px] font-medium text-slate-300 border border-slate-700/50"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Links */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs font-medium">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
        >
          <GithubIcon className="h-4 w-4" />
          <span>Source Code</span>
        </a>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors font-semibold"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
