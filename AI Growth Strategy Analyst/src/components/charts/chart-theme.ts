export const CHART_COLORS = {
  navy: "#17324d",
  blue: "#2f6289",
  teal: "#1b7a70",
  gold: "#b88a42",
  slate: "#718096",
  red: "#a65457",
  grid: "#e6ebef",
  text: "#52616d",
  muted: "#8a97a3",
  surface: "#f6f8f9",
} as const;

export const SERIES_COLORS = [
  CHART_COLORS.navy,
  CHART_COLORS.teal,
  CHART_COLORS.gold,
  CHART_COLORS.slate,
  CHART_COLORS.blue,
  CHART_COLORS.red,
] as const;

export const TOOLTIP_STYLE = {
  backgroundColor: "#ffffff",
  border: "1px solid #dbe3e8",
  borderRadius: "4px",
  boxShadow: "0 12px 30px rgba(15, 23, 42, 0.1)",
  color: CHART_COLORS.navy,
  fontSize: "12px",
};

export const AXIS_TICK = {
  fill: CHART_COLORS.text,
  fontSize: 10,
};
