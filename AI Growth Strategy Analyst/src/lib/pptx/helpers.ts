import PptxGenJS from "pptxgenjs";

import { PPTX_THEME } from "@/lib/pptx/theme";
import type { DeckAnalysis } from "@/lib/pptx/types";

const { colors, fonts, layout } = PPTX_THEME;

export function addHeader(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  title: string,
  section: string,
) {
  slide.background = { color: colors.white };
  slide.addText(section.toUpperCase(), {
    x: layout.marginX,
    y: 0.3,
    w: 4.8,
    h: 0.2,
    fontFace: fonts.body,
    fontSize: 8,
    bold: true,
    color: colors.blue,
    charSpacing: 1.4,
    margin: 0,
  });
  slide.addText(title, {
    x: layout.marginX,
    y: 0.62,
    w: 11.95,
    h: 0.68,
    fontFace: fonts.heading,
    fontSize: 35,
    bold: true,
    color: colors.navy,
    margin: 0,
    fit: "shrink",
    breakLine: false,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: layout.marginX,
    y: 1.48,
    w: 11.97,
    h: 0,
    line: { color: colors.line, width: 1 },
  });
}

export function addFooter(
  slide: PptxGenJS.Slide,
  companyName: string,
  slideNumber: number,
) {
  slide.addText(`${companyName}  |  Confidential`, {
    x: layout.marginX,
    y: 7.14,
    w: 7,
    h: 0.16,
    fontFace: fonts.body,
    fontSize: 7,
    color: colors.muted,
    margin: 0,
  });
  slide.addText(String(slideNumber).padStart(2, "0"), {
    x: 12.03,
    y: 7.1,
    w: 0.6,
    h: 0.18,
    align: "right",
    fontFace: fonts.body,
    fontSize: 8,
    color: colors.muted,
    margin: 0,
  });
}

export function addSectionTitle(
  slide: PptxGenJS.Slide,
  title: string,
  x: number,
  y: number,
  w: number,
  color: string = colors.navy,
) {
  slide.addText(title, {
    x,
    y,
    w,
    h: 0.32,
    fontFace: fonts.heading,
    fontSize: 24,
    bold: true,
    color,
    margin: 0,
    fit: "shrink",
  });
}

export function addBulletList(
  slide: PptxGenJS.Slide,
  items: string[],
  options: {
    x: number;
    y: number;
    w: number;
    h: number;
    fontSize?: number;
    color?: string;
    maxItems?: number;
  },
) {
  const values = items.filter(Boolean).slice(0, options.maxItems ?? 5);
  slide.addText(values.map((item) => `- ${item}`).join("\n"), {
    x: options.x,
    y: options.y,
    w: options.w,
    h: options.h,
    fontFace: fonts.body,
    fontSize: options.fontSize ?? 16,
    color: options.color ?? colors.ink,
    margin: 0.02,
    valign: "top",
    breakLine: false,
    paraSpaceAfter: 8,
    fit: "shrink",
  });
}

export function addTwoColumnLayout(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  left: { title: string; body: string | string[]; accent?: string },
  right: { title: string; body: string | string[]; accent?: string },
) {
  const columns = [
    { ...left, x: 0.68 },
    { ...right, x: 6.83 },
  ];
  columns.forEach((column) => {
    slide.addShape(pptx.ShapeType.rect, {
      x: column.x,
      y: 1.84,
      w: 5.82,
      h: 4.95,
      fill: { color: colors.light },
      line: { color: colors.line, width: 0.8 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: column.x,
      y: 1.84,
      w: 0.07,
      h: 4.95,
      fill: { color: column.accent ?? colors.blue },
      line: { color: column.accent ?? colors.blue },
    });
    addSectionTitle(slide, column.title, column.x + 0.28, 2.14, 5.25);
    if (Array.isArray(column.body)) {
      addBulletList(slide, column.body, {
        x: column.x + 0.28,
        y: 2.78,
        w: 5.2,
        h: 3.45,
        fontSize: 16,
      });
    } else {
      slide.addText(column.body, {
        x: column.x + 0.28,
        y: 2.78,
        w: 5.2,
        h: 3.45,
        fontFace: fonts.body,
        fontSize: 17,
        color: colors.ink,
        margin: 0,
        valign: "top",
        fit: "shrink",
      });
    }
  });
}

export function addSwotTable(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  swot: DeckAnalysis["swot"],
) {
  const cells = [
    ["Strengths", swot.strengths, colors.green],
    ["Weaknesses", swot.weaknesses, colors.red],
    ["Opportunities", swot.opportunities, colors.blue],
    ["Threats", swot.threats, colors.gold],
  ] as const;
  cells.forEach(([title, items, accent], index) => {
    const x = 0.68 + (index % 2) * 6.15;
    const y = 1.82 + Math.floor(index / 2) * 2.56;
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y,
      w: 5.82,
      h: 2.2,
      fill: { color: "F8FAFB" },
      line: { color: colors.line, width: 0.8 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y,
      w: 0.08,
      h: 2.2,
      fill: { color: accent },
      line: { color: accent },
    });
    slide.addText(title, {
      x: x + 0.28,
      y: y + 0.2,
      w: 2.6,
      h: 0.3,
      fontFace: fonts.heading,
      fontSize: 22,
      bold: true,
      color: accent,
      margin: 0,
    });
    addBulletList(slide, items, {
      x: x + 0.28,
      y: y + 0.67,
      w: 5.18,
      h: 1.25,
      fontSize: 14,
      maxItems: 4,
    });
  });
}

export function addKpiTable(
  slide: PptxGenJS.Slide,
  kpis: DeckAnalysis["kpis"],
) {
  slide.addTable([
    [
      { text: "KPI", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Priority", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Target", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Why it matters", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
    ],
    ...kpis.slice(0, 7).map((kpi) => [
      { text: kpi.name },
      { text: `${kpi.importance}/100` },
      { text: kpi.target },
      { text: kpi.definition },
    ]),
  ], {
    x: 0.68,
    y: 1.84,
    w: 11.97,
    h: 4.9,
    colW: [2.35, 1.15, 2.85, 5.62],
    rowH: 0.58,
    border: { type: "solid", color: colors.line, pt: 0.6 },
    fill: { color: colors.white },
    color: colors.ink,
    fontFace: fonts.body,
    fontSize: 12,
    margin: 0.08,
    valign: "middle",
  });
}

export function addActionPlanTable(
  pptx: PptxGenJS,
  slide: PptxGenJS.Slide,
  plan: DeckAnalysis["actionPlan"],
) {
  const phases = [
    ["First 30 days", "Diagnose and design", plan.first30Days, colors.blue],
    ["Next 60 days", "Pilot and instrument", plan.next60Days, colors.teal],
    ["Next 90 days", "Scale and codify", plan.next90Days, colors.gold],
  ] as const;
  phases.forEach(([period, title, items, accent], index) => {
    const x = 0.68 + index * 4.08;
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y: 1.85,
      w: 3.76,
      h: 4.85,
      fill: { color: colors.light },
      line: { color: colors.line, width: 0.8 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y: 1.85,
      w: 3.76,
      h: 0.09,
      fill: { color: accent },
      line: { color: accent },
    });
    slide.addText(period.toUpperCase(), {
      x: x + 0.25,
      y: 2.18,
      w: 3.2,
      h: 0.2,
      fontFace: fonts.body,
      fontSize: 9,
      bold: true,
      color: accent,
      charSpacing: 0.8,
      margin: 0,
    });
    addSectionTitle(slide, title, x + 0.25, 2.65, 3.2);
    addBulletList(slide, items, {
      x: x + 0.25,
      y: 3.35,
      w: 3.2,
      h: 2.65,
      fontSize: 14,
      maxItems: 5,
    });
  });
}

