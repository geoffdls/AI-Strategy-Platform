"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { AXIS_TICK, CHART_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { RiskScoreData } from "@/types/chart";

interface RiskScoreDashboardProps {
  data: RiskScoreData[];
  loading?: boolean;
}

function riskColor(score: number) {
  if (score >= 70) return CHART_COLORS.red;
  if (score >= 50) return CHART_COLORS.gold;
  return CHART_COLORS.slate;
}

export function RiskScoreDashboard({ data, loading }: RiskScoreDashboardProps) {
  return (
    <ChartCard
      title="Enterprise Risk Exposure"
      description="Composite risk score incorporating likelihood, business impact, and mitigation readiness."
      loading={loading}
      insight={`${data[0]?.riskCategory ?? "The highest exposure"} requires an explicit owner and mitigation trigger.`}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 340 }}>
        <BarChart data={data} margin={{ top: 16, right: 12, left: 0, bottom: 58 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="riskCategory" tick={AXIS_TICK} angle={-24} textAnchor="end" interval={0} axisLine={false} tickLine={false} label={{ value: "Risk category", position: "insideBottom", offset: -50, fill: CHART_COLORS.muted, fontSize: 10 }} />
          <YAxis domain={[0, 100]} tick={AXIS_TICK} axisLine={false} tickLine={false} label={{ value: "Risk score", angle: -90, position: "insideLeft", fill: CHART_COLORS.muted, fontSize: 10 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: CHART_COLORS.surface }} />
          <Bar dataKey="score" name="Risk score" radius={[3, 3, 0, 0]} maxBarSize={46}>
            {data.map((item) => <Cell key={item.riskCategory} fill={riskColor(item.score)} />)}
            <LabelList dataKey="score" position="top" fill={CHART_COLORS.text} fontSize={10} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
