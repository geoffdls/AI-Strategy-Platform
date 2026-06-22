"use client";

import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { CHART_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";

interface StrategyScoreGaugeProps {
  score: number;
  recommendation: string;
  loading?: boolean;
}

export function StrategyScoreGauge({ score, recommendation, loading }: StrategyScoreGaugeProps) {
  const color = score >= 75 ? CHART_COLORS.teal : score >= 55 ? CHART_COLORS.gold : CHART_COLORS.red;
  const data = [{ name: "Strategic score", value: score, fill: color }];
  return (
    <ChartCard
      title="Final Strategic Score"
      description="Composite score across growth potential, commercial quality, operational readiness, and risk."
      loading={loading}
      insight={`${recommendation}: the current strategy receives a ${score}/100 executive readiness score.`}
    >
      <div className="relative h-full">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 340 }}>
          <RadialBarChart data={data} innerRadius="68%" outerRadius="94%" startAngle={210} endAngle={-30}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="value" background={{ fill: "#e7ecef" }} cornerRadius={7} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-6">
          <span className="font-mono text-5xl font-semibold tracking-tight text-slate-950">{score}</span>
          <span className="mt-1 text-xs font-semibold text-slate-500">out of 100</span>
          <span className="mt-4 border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-700">{recommendation}</span>
        </div>
      </div>
    </ChartCard>
  );
}
