"use client";

import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { AXIS_TICK, CHART_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { MarketingChannelData } from "@/types/chart";

interface MarketingChannelChartProps {
  data: MarketingChannelData[];
  loading?: boolean;
}

export function MarketingChannelChart({ data, loading }: MarketingChannelChartProps) {
  const sorted = [...data].sort((a, b) => b.roiScore - a.roiScore);
  return (
    <ChartCard
      title="Marketing Channel Effectiveness"
      description="Estimated ROI effectiveness by acquisition channel, ranked from highest to lowest."
      loading={loading}
      height={390}
      insight={`Concentrate initial investment on ${sorted.slice(0, 2).map((item) => item.channel).join(" and ")}.`}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 390 }}>
        <BarChart data={sorted} layout="vertical" margin={{ top: 8, right: 38, left: 22, bottom: 24 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} horizontal={false} />
          <XAxis type="number" domain={[0, 100]} tick={AXIS_TICK} axisLine={false} tickLine={false} label={{ value: "ROI effectiveness score", position: "insideBottom", offset: -12, fill: CHART_COLORS.muted, fontSize: 10 }} />
          <YAxis dataKey="channel" type="category" width={118} tick={AXIS_TICK} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: CHART_COLORS.surface }} />
          <Bar dataKey="roiScore" name="ROI score" fill={CHART_COLORS.blue} radius={[0, 3, 3, 0]} barSize={18}>
            <LabelList dataKey="roiScore" position="right" fill={CHART_COLORS.text} fontSize={10} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
