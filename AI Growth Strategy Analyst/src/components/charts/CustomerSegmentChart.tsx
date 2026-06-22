"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { SERIES_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { CustomerSegmentData } from "@/types/chart";

interface CustomerSegmentChartProps {
  data: CustomerSegmentData[];
  loading?: boolean;
}

export function CustomerSegmentChart({ data, loading }: CustomerSegmentChartProps) {
  return (
    <ChartCard
      title="Customer Portfolio Mix"
      description="Estimated share of the addressable customer portfolio by strategic segment."
      loading={loading}
      insight={`${data[0]?.segment ?? "The leading segment"} represents the largest concentration of customer value.`}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 340 }}>
        <PieChart>
          <Pie data={data} dataKey="percentage" nameKey="segment" cx="50%" cy="44%" outerRadius="72%" label={({ value }) => `${value}%`} labelLine={{ stroke: "#b8c2ca" }} stroke="#ffffff" strokeWidth={2}>
            {data.map((item, index) => <Cell key={item.segment} fill={SERIES_COLORS[index % SERIES_COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => `${value}%`} />
          <Legend verticalAlign="bottom" iconType="square" iconSize={8} wrapperStyle={{ fontSize: 10, color: "#52616d" }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
