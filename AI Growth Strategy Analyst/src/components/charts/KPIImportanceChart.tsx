"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { SERIES_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { KPIImportanceData } from "@/types/chart";

interface KPIImportanceChartProps {
  data: KPIImportanceData[];
  loading?: boolean;
}

export function KPIImportanceChart({ data, loading }: KPIImportanceChartProps) {
  return (
    <ChartCard
      title="KPI Importance Distribution"
      description="Weighted importance of the metrics that should govern executive operating reviews."
      loading={loading}
      insight={`${data[0]?.kpi ?? "Unit economics"} should receive the highest management attention.`}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 340 }}>
        <PieChart>
          <Pie data={data} dataKey="importance" nameKey="kpi" cx="50%" cy="45%" innerRadius="42%" outerRadius="72%" paddingAngle={2} stroke="#ffffff" strokeWidth={2}>
            {data.map((item, index) => <Cell key={item.kpi} fill={SERIES_COLORS[index % SERIES_COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Legend verticalAlign="bottom" iconType="square" iconSize={8} wrapperStyle={{ fontSize: 10, color: "#52616d" }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
