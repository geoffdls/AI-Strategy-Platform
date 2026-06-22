"use client";

import { Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { CHART_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { CompetitivePositionData } from "@/types/chart";

interface CompetitivePositionChartProps {
  data: CompetitivePositionData[];
  companyName: string;
  competitorAName?: string;
  competitorBName?: string;
  loading?: boolean;
}

export function CompetitivePositionChart({
  data,
  companyName,
  competitorAName = "Competitor 1",
  competitorBName = "Competitor 2",
  loading,
}: CompetitivePositionChartProps) {
  return (
    <ChartCard
      title="Competitive Position"
      description="Relative strategic position across brand, economics, product, distribution, loyalty, and awareness."
      loading={loading}
      height={390}
      insight="The widest gaps identify where focused investment can create a more defensible position."
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 390 }}>
        <RadarChart data={data} outerRadius="68%">
          <PolarGrid stroke={CHART_COLORS.grid} />
          <PolarAngleAxis dataKey="category" tick={{ fill: CHART_COLORS.text, fontSize: 10 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: CHART_COLORS.muted, fontSize: 9 }} />
          <Radar name={companyName} dataKey="company" stroke={CHART_COLORS.teal} fill={CHART_COLORS.teal} fillOpacity={0.2} strokeWidth={2} />
          <Radar name={competitorAName} dataKey="competitorA" stroke={CHART_COLORS.navy} fill={CHART_COLORS.navy} fillOpacity={0.08} strokeWidth={1.5} />
          <Radar name={competitorBName} dataKey="competitorB" stroke={CHART_COLORS.gold} fill={CHART_COLORS.gold} fillOpacity={0.08} strokeWidth={1.5} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Legend iconType="line" wrapperStyle={{ fontSize: 10, color: CHART_COLORS.text }} />
        </RadarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
