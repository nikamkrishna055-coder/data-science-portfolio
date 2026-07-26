import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  subtext: string;
  icon: LucideIcon;
  color?: "indigo" | "cyan" | "emerald" | "violet";
}

export default function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  color = "indigo",
}: StatCardProps) {
  const colorMap = {
    indigo: "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
    cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-400",
    emerald: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    violet: "border-violet-500/30 bg-violet-500/10 text-violet-400",
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-md transition-all hover:border-slate-700 hover:bg-slate-900/80">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
          {label}
        </span>
        <div className={`rounded-xl border p-2.5 ${colorMap[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-3xl font-extrabold font-mono tracking-tight text-white sm:text-4xl">
          {value}
        </p>
        <p className="text-xs text-slate-400 font-sans">{subtext}</p>
      </div>
    </div>
  );
}
