export const PPTX_THEME = {
  colors: {
    navy: "17324D",
    blue: "2F6289",
    teal: "1B7A70",
    gold: "B88A42",
    ink: "17202A",
    slate: "52616D",
    muted: "82909C",
    light: "F4F7F8",
    line: "D9E1E6",
    white: "FFFFFF",
    red: "A65457",
    green: "287A5B",
  },
  fonts: {
    heading: "Aptos Display",
    body: "Aptos",
  },
  layout: {
    width: 13.333,
    height: 7.5,
    marginX: 0.68,
    contentTop: 1.72,
    contentBottom: 6.85,
  },
} as const;

export const CHART_COLORS = [
  PPTX_THEME.colors.blue,
  PPTX_THEME.colors.teal,
  PPTX_THEME.colors.gold,
  PPTX_THEME.colors.slate,
  PPTX_THEME.colors.red,
];
