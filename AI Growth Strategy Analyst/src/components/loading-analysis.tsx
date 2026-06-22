"use client";

import { motion } from "framer-motion";
import { BarChart3, BrainCircuit, FileChartColumn, Search, Target } from "lucide-react";

const stages = [
  { icon: Search, label: "Researching the company, competitors, and market benchmarks" },
  { icon: BrainCircuit, label: "Analyzing business model and strategic context" },
  { icon: BarChart3, label: "Prioritizing revenue, market, and channel opportunities" },
  { icon: Target, label: "Building KPI framework and 90-day roadmap" },
  { icon: FileChartColumn, label: "Structuring executive-ready deliverables" },
];

export function LoadingAnalysis() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f2235]/95 px-6 text-white backdrop-blur-sm">
      <div className="w-full max-w-xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d0aa67]">Strategy engine</p>
            <h2 className="mt-3 text-2xl font-semibold">Building your strategic analysis</h2>
          </div>
          <motion.div
            className="h-12 w-12 rounded-full border-2 border-white/15 border-t-[#d0aa67]"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <div className="space-y-3">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.label}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: [0.25, 1, 0.25] }}
              transition={{ duration: 2.8, delay: index * 0.55, repeat: Infinity }}
              className="flex items-center gap-4 border border-white/10 bg-white/[0.04] p-4"
            >
              <stage.icon className="h-4 w-4 text-[#d0aa67]" />
              <span className="text-sm text-slate-200">{stage.label}</span>
            </motion.div>
          ))}
        </div>
        <p className="mt-7 text-center text-xs text-slate-400">No company information is permanently stored.</p>
      </div>
    </div>
  );
}
