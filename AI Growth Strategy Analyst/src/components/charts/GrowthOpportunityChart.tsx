"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { AXIS_TICK, CHART_COLORS, SERIES_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { GrowthOpportunityData } from "@/types/chart";

interface GrowthOpportunityChartProps {
  data: GrowthOpportunityData[];
  loading?: boolean;
}

export function GrowthOpportunityChart({ data, loading }: GrowthOpportunityChartProps) {
  const sorted = [...data].sort((a, b) => b.score - a.score);
  return (
    <ChartCard
      title="Growth Opportunity Ranking"
      description="Strategic growth initiatives ranked by expected impact and organizational fit."
      loading={loading}
      insight={`${sorted[0]?.opportunity ?? "The top-ranked initiative"} is the strongest expansion path.`}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 340 }}>
        <BarChart data={sorted} margin={{ top: 16, right: 12, left: 0, bottom: 62 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="opportunity" tick={AXIS_TICK} angle={-24} textAnchor="end" interval={0} axisLine={false} tickLine={false} label={{ value: "Growth opportunity", position: "insideBottom", offset: -54, fill: CHART_COLORS.muted, fontSize: 10 }} />
          <YAxis domain={[0, 100]} tick={AXIS_TICK} axisLine={false} tickLine={false} label={{ value: "Priority score", angle: -90, position: "insideLeft", fill: CHART_COLORS.muted, fontSize: 10 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: CHART_COLORS.surface }} />
          <Bar dataKey="score" name="Priority score" radius={[3, 3, 0, 0]} maxBarSize={46}>
            {sorted.map((item, index) => <Cell key={item.opportunity} fill={SERIES_COLORS[index % SERIES_COLORS.length]} />)}
            <LabelList dataKey="score" position="top" fill={CHART_COLORS.text} fontSize={10} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
