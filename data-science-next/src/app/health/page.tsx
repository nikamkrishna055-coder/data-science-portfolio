import PageHeader from "@/components/PageHeader";
import { Activity, Server, Clock, Database, CheckCircle2, AlertTriangle } from "lucide-react";

interface TodoItem {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function fetchHealthCheckData(): Promise<{ data: TodoItem; apiUrl: string; latencyMs: number }> {
  const startTime = Date.now();
  const baseUrl = process.env.API_BASE_URL || "https://jsonplaceholder.typicode.com";
  const apiUrl = `${baseUrl}/todos/1`;

  const res = await fetch(apiUrl, {
    cache: "no-store",
  });

  const latencyMs = Date.now() - startTime;

  if (!res.ok) {
    throw new Error(`Failed to fetch telemetry data from ${apiUrl}. HTTP status: ${res.status}`);
  }

  const data = await res.json();
  return { data, apiUrl, latencyMs };
}

export default async function HealthPage() {
  let data: TodoItem | null = null;
  let apiUrlUsed = "";
  let latency = 0;
  let error: string | null = null;
  const timestamp = new Date().toISOString();

  try {
    const result = await fetchHealthCheckData();
    data = result.data;
    apiUrlUsed = result.apiUrl;
    latency = result.latencyMs;
  } catch (err) {
    error = err instanceof Error ? err.message : "An unexpected telemetry exception occurred.";
  }

  return (
    <div className="space-y-8 py-4">
      <PageHeader
        badge="API Telemetry Dashboard"
        title="Live Server Diagnostics & Health"
        description="Real-time server-side API telemetry verification using cache: 'no-store' dynamic data fetching."
      />

      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8 backdrop-blur-xl space-y-8 overflow-hidden shadow-2xl">
        {/* Status Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div className="flex items-center gap-3">
            <div className={`relative flex h-10 w-10 items-center justify-center rounded-xl border ${
              error 
                ? "border-rose-500/30 bg-rose-500/10 text-rose-400" 
                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
            }`}>
              {error ? <AlertTriangle className="h-5 w-5" /> : <Activity className="h-5 w-5 animate-pulse" />}
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                System Operational Status
              </span>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Status:{" "}
                <span className={error ? "text-rose-400" : "text-emerald-400 font-mono"}>
                  {error ? "DEGRADED" : "HEALTHY (200 OK)"}
                </span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-4 py-1.5 font-mono text-xs text-slate-300">
            <Server className="h-4 w-4 text-cyan-400" />
            <span>Server Latency: <strong className="text-cyan-400">{latency}ms</strong></span>
          </div>
        </div>

        {/* Diagnostic Metrics Cards */}
        {error ? (
          <div className="rounded-2xl bg-rose-500/10 p-5 border border-rose-500/30 text-sm text-rose-300 space-y-2">
            <p className="font-bold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-rose-400" />
              <span>Diagnostic Failure Detected:</span>
            </p>
            <p className="font-mono text-xs">{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-slate-900/60 p-5 border border-slate-800/80 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-cyan-400" />
                Fetched Item ID
              </span>
              <p className="text-3xl font-extrabold font-mono text-white">#{data?.id}</p>
              <p className="text-[11px] text-slate-400">Unique payload identifier</p>
            </div>

            <div className="rounded-2xl bg-slate-900/60 p-5 border border-slate-800/80 space-y-1 sm:col-span-2 overflow-hidden">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-indigo-400" />
                Fetched Title Payload
              </span>
              <p className="text-base font-semibold text-white truncate font-mono">
                &quot;{data?.title}&quot;
              </p>
              <p className="text-[11px] text-slate-400">JSON response title string</p>
            </div>

            <div className="rounded-2xl bg-slate-900/60 p-5 border border-slate-800/80 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Completion State
              </span>
              <p className="text-base font-bold font-mono">
                {data?.completed ? (
                  <span className="text-emerald-400">TRUE (Completed)</span>
                ) : (
                  <span className="text-amber-400">FALSE (Pending)</span>
                )}
              </p>
              <p className="text-[11px] text-slate-400">Boolean task evaluation</p>
            </div>
          </div>
        )}

        {/* Code View for Raw JSON Payload */}
        {data && (
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
              Raw JSON Response Body
            </span>
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-cyan-300 overflow-x-auto">
              <pre>
                <code>{JSON.stringify(data, null, 2)}</code>
              </pre>
            </div>
          </div>
        )}

        {/* Footer Details */}
        <div className="border-t border-slate-800/80 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-slate-400 font-mono gap-2 overflow-hidden">
          <span className="truncate max-w-full">
            Target Endpoint: <strong className="text-slate-200">{apiUrlUsed || `${process.env.API_BASE_URL}/todos/1`}</strong>
          </span>
          <span className="shrink-0 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-cyan-400" />
            <span>Timestamp: {timestamp}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
