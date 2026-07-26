interface PageHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  className?: string;
}

export default function PageHeader({
  badge,
  title,
  description,
  className = "",
}: PageHeaderProps) {
  return (
    <div className={`relative space-y-3 pb-8 pt-4 ${className}`}>
      {/* Background Glow */}
      <div className="absolute -left-10 -top-10 -z-10 h-32 w-32 rounded-full bg-indigo-600/15 blur-3xl" />
      <div className="absolute left-40 top-0 -z-10 h-32 w-32 rounded-full bg-cyan-500/15 blur-3xl" />

      {badge && (
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>{badge}</span>
        </div>
      )}

      <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h1>

      {description && (
        <p className="max-w-3xl text-base text-slate-400 sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
