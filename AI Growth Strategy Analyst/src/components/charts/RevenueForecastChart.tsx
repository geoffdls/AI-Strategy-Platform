"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { ChartCard } from "@/components/charts/ChartCard";
import { AXIS_TICK, CHART_COLORS, TOOLTIP_STYLE } from "@/components/charts/chart-theme";
import type { RevenueForecastData } from "@/types/chart";

interface RevenueForecastChartProps {
  data: RevenueForecastData[];
  loading?: boolean;
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
  notation: "compact",
});

export function RevenueForecastChart({ data, loading }: RevenueForecastChartProps) {
  const first = data[0]?.revenue ?? 0;
  const last = data.at(-1)?.revenue ?? 0;
  const growth = first > 0 ? Math.round(((last - first) / first) * 100) : 0;
  return (
    <ChartCard
      title="Six-Month Revenue Forecast"
      description={first > 0 ? "Conservative base-case trajectory anchored to entered monthly revenue." : "Pre-revenue base case; no speculative revenue is presented before paid demand is validated."}
      loading={loading}
      insight={first > 0 ? `The forecast implies ${growth}% growth from the first to sixth month.` : "The company entered $0 monthly revenue, so the chart remains at zero until real traction exists."}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 640, height: 340 }}>
        <LineChart data={data} margin={{ top: 16, right: 22, left: 10, bottom: 28 }}>
          <CartesianGrid stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="month" tick={AXIS_TICK} axisLine={false} tickLine={false} label={{ value: "Forecast period", position: "insideBottom", offset: -16, fill: CHART_COLORS.muted, fontSize: 10 }} />
          <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} tickFormatter={(value: number) => currency.format(value)} label={{ value: "Revenue", angle: -90, position: "insideLeft", fill: CHART_COLORS.muted, fontSize: 10 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => currency.format(Number(value))} />
          <Line type="monotone" dataKey="revenue" name="Forecast revenue" stroke={CHART_COLORS.teal} strokeWidth={3} dot={{ r: 4, fill: "#ffffff", stroke: CHART_COLORS.teal, strokeWidth: 2 }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
