"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  FileChartColumn,
  Gauge,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { examples } from "@/lib/examples";
import type { CompanyInput } from "@/lib/schemas";

const features = [
  { icon: ChartNoAxesCombined, title: "Revenue Growth Intelligence", text: "Prioritized revenue streams, packaging, pricing, and expansion opportunities." },
  { icon: BriefcaseBusiness, title: "Corporate Strategy Analysis", text: "Market position, strategic choices, expansion paths, and decision frameworks." },
  { icon: BarChart3, title: "Marketing Optimization", text: "Channel economics, acquisition strategy, positioning, messaging, and retention." },
  { icon: Network, title: "Competitive Intelligence", text: "Competitive mapping, differentiation, strategic threats, and whitespace." },
  { icon: FileChartColumn, title: "Executive Deck Generation", text: "A downloadable 13-slide consulting-style PowerPoint deliverable." },
  { icon: Gauge, title: "KPI Framework", text: "Executive scorecards, targets, definitions, and measurement cadence." },
  { icon: ShieldCheck, title: "Operations Analysis", text: "Workflow redesign, bottleneck removal, automation, and AI implementation." },
];

export function Landing({
  onStart,
  onExample,
}: {
  onStart: () => void;
  onExample: (input: CompanyInput) => void;
}) {
  return (
    <div className="bg-[#f8fafb] text-slate-950">
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#0f2235] text-white">
        <div className="absolute inset-0 strategy-grid opacity-20" />
        <div className="absolute -right-40 top-20 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-20 top-40 h-[360px] w-[360px] rounded-full border border-white/10" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pb-32 lg:pt-40">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <div className="mb-7 inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
              <Sparkles className="h-3.5 w-3.5 text-[#cfaa68]" />
              AI-powered strategy intelligence
            </div>
            <h1 className="max-w-4xl text-balance font-heading text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.25rem]">
              Enterprise AI Strategy Platform for Revenue, Growth, and Business Intelligence
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Generate consulting-grade business strategy analysis powered by AI—structured for executive decisions, operating teams, and investor review.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button onClick={onStart} size="lg" className="h-12 rounded-sm bg-[#d0aa67] px-6 text-[#102438] hover:bg-[#dfbc7c]">
                Start Analysis <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <span className="text-xs text-slate-400">No account required · Data is not permanently stored</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 translate-x-5 translate-y-5 border border-white/10 bg-white/[0.025]" />
            <div className="relative border border-white/15 bg-[#132a40]/95 p-6 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Strategy control center</p>
                  <p className="mt-1 text-lg font-semibold">Northstar Fitness</p>
                </div>
                <div className="border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">Invest</div>
              </div>
              <div className="grid grid-cols-3 gap-3 py-5">
                {[["82", "Strategy score"], ["4", "Priority plays"], ["90d", "Action plan"]].map(([value, label]) => (
                  <div key={label} className="border border-white/10 bg-white/[0.035] p-4">
                    <p className="font-mono text-2xl font-semibold">{value}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
              <div className="border border-white/10 bg-white/[0.025] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-semibold">Revenue opportunity priority</p>
                  <p className="font-mono text-[10px] text-slate-500">IMPACT / EFFORT</p>
                </div>
                {[["Premium outcome package", 92], ["Recurring advisory", 86], ["Lifecycle upsell", 81], ["Partner distribution", 74]].map(([label, value]) => (
                  <div key={String(label)} className="mb-3 grid grid-cols-[1fr_2fr_32px] items-center gap-3 text-[11px]">
                    <span className="text-slate-300">{label}</span>
                    <div className="h-1.5 bg-white/10"><div className="h-full bg-[#cfaa68]" style={{ width: `${value}%` }} /></div>
                    <span className="font-mono text-right text-slate-400">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1f5a85]">Decision infrastructure</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">From business context to an executive-ready strategic plan</h2>
          <p className="mt-4 leading-7 text-slate-600">A rigorous, structured analysis across commercial strategy, operations, market position, and implementation.</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="min-h-52 bg-white p-7">
              <feature.icon className="h-5 w-5 text-[#1f5a85]" strokeWidth={1.7} />
              <h3 className="mt-8 text-base font-semibold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{feature.text}</p>
            </div>
          ))}
          <div className="min-h-52 bg-[#173149] p-7 text-white">
            <p className="font-mono text-4xl font-semibold text-[#d0aa67]">13</p>
            <h3 className="mt-8 text-base font-semibold">Executive slides</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">A complete narrative from diagnosis through recommendation and roadmap.</p>
          </div>
        </div>
      </section>

      <section id="sample-analysis" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1f5a85]">Sample analysis mode</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Test the platform with a representative business</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-500">Choose a profile to prefill the complete intake and generate a full demonstration report.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {examples.map((example, index) => (
              <Card key={example.label} className="group rounded-sm border-slate-200 p-0 shadow-none transition hover:border-slate-400 hover:shadow-lg hover:shadow-slate-950/5">
                <button onClick={() => onExample(example.input)} className="flex w-full items-center gap-5 p-6 text-left">
                  <span className="font-mono text-xs text-slate-400">0{index + 1}</span>
                  <span className="flex-1">
                    <span className="block font-semibold">{example.label}</span>
                    <span className="mt-1 block text-sm text-slate-500">{example.description}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#1f5a85]" />
                </button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
