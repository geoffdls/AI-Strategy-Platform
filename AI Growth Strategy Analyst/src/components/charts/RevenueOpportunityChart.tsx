"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { AXIS_TICK, CHART_COLORS, SERIES_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { RevenueOpportunityData } from "@/types/chart";

interface RevenueOpportunityChartProps {
  data: RevenueOpportunityData[];
  loading?: boolean;
}

export function RevenueOpportunityChart({ data, loading }: RevenueOpportunityChartProps) {
  return (
    <ChartCard
      title="Revenue Opportunity Analysis"
      description="Relative revenue potential scored from 1â€“100 across recommended monetization paths."
      loading={loading}
      insight={`${data[0]?.revenueStream ?? "The leading opportunity"} has the strongest near-term revenue potential.`}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 340 }}>
        <BarChart data={data} margin={{ top: 16, right: 12, left: 0, bottom: 58 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="revenueStream" tick={AXIS_TICK} angle={-24} textAnchor="end" interval={0} axisLine={false} tickLine={false} label={{ value: "Revenue stream", position: "insideBottom", offset: -50, fill: CHART_COLORS.muted, fontSize: 10 }} />
          <YAxis domain={[0, 100]} tick={AXIS_TICK} axisLine={false} tickLine={false} label={{ value: "Potential score", angle: -90, position: "insideLeft", fill: CHART_COLORS.muted, fontSize: 10 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: CHART_COLORS.surface }} />
          <Bar dataKey="score" name="Revenue potential" radius={[3, 3, 0, 0]} maxBarSize={46}>
            {data.map((item, index) => <Cell key={item.revenueStream} fill={SERIES_COLORS[index % SERIES_COLORS.length]} />)}
            <LabelList dataKey="score" position="top" fill={CHART_COLORS.text} fontSize={10} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
