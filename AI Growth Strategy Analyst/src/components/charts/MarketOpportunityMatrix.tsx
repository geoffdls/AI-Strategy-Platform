"use client";

import { CartesianGrid, Cell, LabelList, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { AXIS_TICK, CHART_COLORS, SERIES_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { MarketOpportunityData } from "@/types/chart";

interface MarketOpportunityMatrixProps {
  data: MarketOpportunityData[];
  loading?: boolean;
}

export function MarketOpportunityMatrix({ data, loading }: MarketOpportunityMatrixProps) {
  return (
    <ChartCard
      title="Market Opportunity Matrix"
      description="Potential market opportunities plotted by relative market size and ease of entry."
      loading={loading}
      height={390}
      insight="Prioritize opportunities in the upper-right quadrant where market attractiveness and accessibility overlap."
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 390 }}>
        <ScatterChart margin={{ top: 22, right: 42, bottom: 34, left: 6 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} />
          <XAxis type="number" dataKey="marketSize" name="Market size" domain={[0, 100]} tick={AXIS_TICK} label={{ value: "Market size â†’", position: "insideBottom", offset: -20, fill: CHART_COLORS.muted, fontSize: 10 }} />
          <YAxis type="number" dataKey="easeOfEntry" name="Ease of entry" domain={[0, 100]} tick={AXIS_TICK} label={{ value: "Ease of entry â†’", angle: -90, position: "insideLeft", fill: CHART_COLORS.muted, fontSize: 10 }} />
          <ZAxis range={[100, 360]} />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={TOOLTIP_STYLE} />
          <Scatter data={data}>
            {data.map((item, index) => <Cell key={item.opportunity} fill={SERIES_COLORS[index % SERIES_COLORS.length]} stroke="#ffffff" strokeWidth={2} />)}
            <LabelList dataKey="opportunity" position="top" fill={CHART_COLORS.text} fontSize={9} />
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
