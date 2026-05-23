"use client";

import { useState } from "react";
import UploadPanel from "./components/upload/upload_panel";
import { mockReport } from "@/mockreport";

import {
  ShieldAlert,
  Activity,
  DollarSign,
  AlertTriangle,
  Database,
  GitBranch,
} from "lucide-react";

export default function Home() {
  const [report, setReport] = useState(mockReport);

  const runPipeline = async (input: any) => {
    try {
      console.log("Sending to backend:", input);

      const res = await fetch(
        "https://regulatory-app.fly.dev/run-pipeline",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            dataset: input,
          }),
        }
      );

      if (!res.ok) {
        throw new Error(`Backend error: ${res.status}`);
      }

      const data = await res.json();

      console.log("Backend response:", data);

      setReport(data);
    } catch (err) {
      console.error("Pipeline failed:", err);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none">

        <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-cyan-500/10 blur-3xl rounded-full" />

        <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-emerald-500/10 blur-3xl rounded-full" />

      </div>

      <div className="relative max-w-7xl mx-auto p-8 space-y-8">

        {/* HEADER */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">

          <div>
            <h1 className="text-5xl font-black tracking-tight">
              Regulatory Command Center
            </h1>

            <p className="text-zinc-400 mt-3 text-lg">
              Real-time compliance analytics & risk telemetry
            </p>
          </div>

          {/* SYSTEM STATUS */}
          <div
            className="
              flex items-center gap-4
              bg-zinc-900/70
              border border-zinc-800
              rounded-3xl
              px-6 py-4
              backdrop-blur-xl
            "
          >

            <div className="relative">

              <div className="w-4 h-4 rounded-full bg-emerald-400" />

              <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-40" />

            </div>

            <div>
              <div className="text-emerald-400 font-bold">
                SYSTEM ONLINE
              </div>

              <div className="text-zinc-500 text-sm">
                PIPELINE ACTIVE
              </div>
            </div>

          </div>

        </div>

        {/* UPLOAD PANEL */}
        <div
          className="
            bg-zinc-900/60
            border border-zinc-800
            rounded-3xl
            p-6
            backdrop-blur-xl
          "
        >
          <UploadPanel onRun={runPipeline} />
        </div>

        {/* KPI GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <MetricCard
            title="NAV"
            value={`$${report.metrics?.nav?.toLocaleString?.() ?? 0}`}
            icon={<DollarSign size={30} />}
            glow="cyan"
          />

          <MetricCard
            title="Currency"
            value={report.metrics?.currency ?? "USD"}
            icon={<Database size={30} />}
            glow="emerald"
          />

          <MetricCard
            title="Validation Errors"
            value={report.validation?.errors?.length ?? 0}
            icon={<AlertTriangle size={30} />}
            glow="orange"
          />

          <MetricCard
            title="Dataset Rows"
            value={report.dataset_summary?.rows ?? 0}
            icon={<Activity size={30} />}
            glow="red"
          />

        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* VALIDATION FEED */}
          <div
            className="
              xl:col-span-2
              bg-zinc-900/60
              border border-zinc-800
              rounded-3xl
              p-8
              backdrop-blur-xl
            "
          >

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-2xl font-bold">
                Validation Feed
              </h2>

              <div className="text-zinc-500 text-sm">
                LIVE EVENTS
              </div>

            </div>

            <div className="space-y-4">

              {(report.validation?.errors ?? []).length === 0 ? (
                <div
                  className="
                    p-4 rounded-2xl
                    bg-emerald-500/10
                    border border-emerald-500/20
                    text-emerald-400
                  "
                >
                  No validation errors detected.
                </div>
              ) : (
                report.validation.errors.map(
                  (err: any, idx: number) => (
                    <div
                      key={idx}
                      className="
                        p-4 rounded-2xl
                        bg-red-500/10
                        border border-red-500/20
                        text-red-300
                      "
                    >
                      {JSON.stringify(err)}
                    </div>
                  )
                )
              )}

            </div>

          </div>

          {/* METADATA */}
          <div
            className="
              bg-zinc-900/60
              border border-zinc-800
              rounded-3xl
              p-8
              backdrop-blur-xl
            "
          >

            <h2 className="text-2xl font-bold mb-6">
              Pipeline Metadata
            </h2>

            <div className="space-y-5">

              <MetaRow
                label="Generated"
                value={report.meta?.generated_at ?? "N/A"}
              />

              <MetaRow
                label="Report Type"
                value={report.meta?.report_type ?? "N/A"}
              />

              <MetaRow
                label="Version"
                value={report.meta?.version ?? "N/A"}
              />

              <MetaRow
                label="Columns"
                value={
                  report.dataset_summary?.columns?.length ?? 0
                }
              />

            </div>

          </div>

        </div>

        {/* POSITIONS */}
        <div
          className="
            bg-zinc-900/60
            border border-zinc-800
            rounded-3xl
            p-8
            backdrop-blur-xl
          "
        >

          <div className="flex items-center gap-3 mb-6">

            <ShieldAlert className="text-cyan-400" />

            <h2 className="text-2xl font-bold">
              Positions
            </h2>

          </div>

          <div className="space-y-3">

            {(report.positions ?? []).length === 0 ? (
              <div className="text-zinc-500">
                No positions available
              </div>
            ) : (
              report.positions.map((pos: any, idx: number) => (
                <div
                  key={idx}
                  className="
                    flex items-center justify-between
                    bg-zinc-950/70
                    border border-zinc-800
                    rounded-2xl
                    p-4
                  "
                >

                  <div>
                    <div className="font-semibold">
                      {pos.symbol ?? "Unknown Asset"}
                    </div>

                    <div className="text-zinc-500 text-sm">
                      {pos.currency ?? "USD"}
                    </div>
                  </div>

                  <div className="text-cyan-400 font-bold">
                    ${pos.quantity ?? 0}
                  </div>

                </div>
              ))
            )}

          </div>

        </div>

        {/* LINEAGE */}
        <div
          className="
            bg-zinc-900/60
            border border-zinc-800
            rounded-3xl
            p-8
            backdrop-blur-xl
          "
        >

          <div className="flex items-center gap-3 mb-6">

            <GitBranch className="text-emerald-400" />

            <h2 className="text-2xl font-bold">
              Data Lineage
            </h2>

          </div>

          <pre className="text-zinc-400 overflow-auto text-sm">
            {JSON.stringify(report.lineage, null, 2)}
          </pre>

        </div>

      </div>
    </main>
  );
}

function MetricCard({
  title,
  value,
  icon,
  glow,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  glow: "cyan" | "red" | "orange" | "emerald";
}) {
  const glowStyles: Record<string, string> = {
    cyan: "text-cyan-400",
    red: "text-red-400",
    orange: "text-orange-400",
    emerald: "text-emerald-400",
  };

  return (
    <div
      className={`
        bg-zinc-900/70
        border border-zinc-800
        rounded-3xl
        p-6
        backdrop-blur-xl
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:border-zinc-700
      `}
    >

      <div className="flex items-center justify-between">

        <div>

          <p className="text-zinc-400 text-sm uppercase tracking-widest">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-3 text-white">
            {value}
          </h2>

        </div>

        <div className={glowStyles[glow]}>
          {icon}
        </div>

      </div>

    </div>
  );
}

function MetaRow({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-800 pb-3">

      <span className="text-zinc-400">
        {label}
      </span>

      <span className="font-semibold text-white text-right">
        {value}
      </span>

    </div>
  );
}