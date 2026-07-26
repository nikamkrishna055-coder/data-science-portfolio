interface PlaceholderCardProps {
  title: string;
  description: string;
  badge?: string;
  className?: string;
}

export default function PlaceholderCard({
  title,
  description,
  badge,
  className = "",
}: PlaceholderCardProps) {
  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/40 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-indigo-500/10 ${className}`}
    >
      <div className="space-y-3">
        {badge && (
          <span className="inline-block rounded-md border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
            {badge}
          </span>
        )}
        <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
          {title}
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 font-mono text-xs font-medium text-slate-500">
        <span>Portfolio Module</span>
        <span className="text-cyan-400 group-hover:underline">Explore Details &rarr;</span>
      </div>
    </div>
  );
}
