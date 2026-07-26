interface CodeWindowProps {
  title?: string;
  code: string;
  language?: string;
}

export default function CodeWindow({
  title = "model_pipeline.py",
  code,
  language = "python",
}: CodeWindowProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 font-mono text-xs shadow-2xl">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80 inline-block" />
          <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-2 font-mono text-xs font-medium text-slate-300">{title}</span>
        </div>
        <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-cyan-400 uppercase">
          {language}
        </span>
      </div>

      {/* Code Area */}
      <div className="overflow-x-auto p-4 leading-relaxed text-slate-300">
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
