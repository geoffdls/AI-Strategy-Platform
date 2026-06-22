import PptxGenJS from "pptxgenjs";

import {
  addActionPlanTable,
  addBulletList,
  addFooter,
  addHeader,
  addKpiTable,
  addSectionTitle,
  addSwotTable,
  addTwoColumnLayout,
} from "@/lib/pptx/helpers";
import { PPTX_THEME } from "@/lib/pptx/theme";
import type { StrategyDeckData } from "@/lib/pptx/types";

const { colors, fonts } = PPTX_THEME;

function severity(likelihood: number, impact: number): string {
  const score = likelihood * impact;
  if (score >= 5600) return "Critical";
  if (score >= 3600) return "High";
  if (score >= 1800) return "Medium";
  return "Low";
}

export function createTitleSlide(pptx: PptxGenJS, data: StrategyDeckData) {
  const slide = pptx.addSlide();
  slide.background = { color: colors.navy };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 0.16,
    h: 7.5,
    fill: { color: colors.gold },
    line: { color: colors.gold },
  });
  slide.addText("AI GROWTH STRATEGY ANALYST", {
    x: 0.86,
    y: 0.72,
    w: 5.2,
    h: 0.22,
    fontFace: fonts.body,
    fontSize: 9,
    bold: true,
    color: "A9BBC9",
    charSpacing: 1.7,
    margin: 0,
  });
  slide.addText(data.company.companyName, {
    x: 0.86,
    y: 2.0,
    w: 11,
    h: 0.78,
    fontFace: fonts.heading,
    fontSize: 50,
    bold: true,
    color: colors.white,
    margin: 0,
    fit: "shrink",
  });
  slide.addText("AI Growth Strategy Analysis", {
    x: 0.86,
    y: 2.98,
    w: 9.8,
    h: 0.48,
    fontFace: fonts.body,
    fontSize: 24,
    color: "D4DFE7",
    margin: 0,
  });
  slide.addText(`${data.company.industry}  |  ${data.company.geographicMarket}`, {
    x: 0.86,
    y: 4.02,
    w: 8,
    h: 0.25,
    fontFace: fonts.body,
    fontSize: 14,
    color: "A9BBC9",
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.86,
    y: 5.73,
    w: 2.0,
    h: 0,
    line: { color: colors.gold, width: 2 },
  });
  slide.addText(new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }), {
    x: 0.86,
    y: 6.02,
    w: 3.8,
    h: 0.25,
    fontFace: fonts.body,
    fontSize: 12,
    color: "A9BBC9",
    margin: 0,
  });
  addFooter(slide, data.company.companyName, 1);
}

export function createExecutiveSummarySlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "A higher-retention offer and channel focus can unlock the strongest near-term growth",
    "Executive summary",
  );
  const summaryCards = [
    ["Recommendation", data.analysis.recommendation, colors.green],
    ["Strategic score", `${data.analysis.finalStrategicScore}/100`, colors.blue],
    ["Immediate move", data.analysis.executiveSummary.immediateRecommendation, colors.gold],
  ] as const;
  summaryCards.forEach(([label, value, accent], index) => {
    const x = index === 2 ? 5.32 : 0.68 + index * 2.3;
    const w = index === 2 ? 7.33 : 2.05;
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y: 1.82,
      w,
      h: 1.18,
      fill: { color: colors.light },
      line: { color: colors.line, width: 0.7 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y: 1.82,
      w: 0.06,
      h: 1.18,
      fill: { color: accent },
      line: { color: accent },
    });
    slide.addText(label.toUpperCase(), {
      x: x + 0.2,
      y: 2.03,
      w: w - 0.4,
      h: 0.18,
      fontFace: fonts.body,
      fontSize: 8,
      bold: true,
      color: accent,
      charSpacing: 0.7,
      margin: 0,
    });
    slide.addText(value, {
      x: x + 0.2,
      y: 2.38,
      w: w - 0.4,
      h: 0.4,
      fontFace: fonts.heading,
      fontSize: index === 2 ? 18 : 24,
      bold: true,
      color: colors.navy,
      margin: 0,
      fit: "shrink",
    });
  });
  addSectionTitle(slide, "Top strategic priorities", 0.68, 3.54, 5.3);
  addBulletList(slide, data.analysis.executiveSummary.topPriorities, {
    x: 0.68,
    y: 4.08,
    w: 5.7,
    h: 2.2,
    fontSize: 17,
    maxItems: 3,
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 6.82,
    y: 3.5,
    w: 5.83,
    h: 2.82,
    fill: { color: "F8FAFB" },
    line: { color: colors.line, width: 0.8 },
  });
  addSectionTitle(slide, "Strategic diagnosis", 7.1, 3.8, 5.1);
  slide.addText(data.analysis.executiveSummary.biggestWeakness, {
    x: 7.1,
    y: 4.4,
    w: 5.1,
    h: 1.42,
    fontFace: fonts.body,
    fontSize: 17,
    color: colors.ink,
    margin: 0,
    fit: "shrink",
  });
  addFooter(slide, data.company.companyName, page);
}

export function createBusinessModelSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Sharper customer focus can improve revenue quality without changing the core model",
    "Business model overview",
  );
  addTwoColumnLayout(
    pptx,
    slide,
    {
      title: "Current business model",
      body: data.analysis.businessModelAnalysis.currentModel,
      accent: colors.blue,
    },
    {
      title: "Target customers",
      body: data.company.targetCustomers,
      accent: colors.teal,
    },
  );
  slide.addShape(pptx.ShapeType.rect, {
    x: 1.35,
    y: 5.68,
    w: 10.63,
    h: 0.82,
    fill: { color: "FFF9EF" },
    line: { color: "EAD7AF", width: 0.8 },
  });
  slide.addText("KEY BUSINESS CHALLENGE", {
    x: 1.62,
    y: 5.9,
    w: 2.25,
    h: 0.2,
    fontFace: fonts.body,
    fontSize: 9,
    bold: true,
    color: colors.gold,
    charSpacing: 0.7,
    margin: 0,
  });
  slide.addText(data.company.biggestChallenges, {
    x: 3.88,
    y: 5.83,
    w: 7.72,
    h: 0.35,
    fontFace: fonts.body,
    fontSize: 16,
    bold: true,
    color: colors.navy,
    margin: 0,
    fit: "shrink",
  });
  addFooter(slide, data.company.companyName, page);
}

export function createRevenueSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Recurring revenue and pricing optimization offer the fastest path to margin expansion",
    "Revenue strategy",
  );
  const opportunities = data.analysis.revenueStrategy.opportunities.slice(0, 5);
  slide.addChart(pptx.ChartType.bar, [{
    name: "Priority score",
    labels: opportunities.map((item) => item.name),
    values: opportunities.map((item) => item.score),
  }], {
    x: 0.68,
    y: 1.84,
    w: 5.85,
    h: 4.75,
    catAxisLabelFontSize: 11,
    valAxisLabelFontSize: 9,
    valAxisMinVal: 0,
    valAxisMaxVal: 100,
    showLegend: false,
    showValue: true,
    chartColors: [colors.teal],
    valGridLine: { color: "E6EBEF", size: 1 },
    border: { color: colors.line, pt: 0.5 },
  });
  addSectionTitle(slide, "New revenue streams", 6.88, 1.9, 2.8);
  addBulletList(slide, data.analysis.revenueStrategy.newRevenueStreams, {
    x: 6.88,
    y: 2.42,
    w: 5.45,
    h: 1.55,
    fontSize: 15,
    maxItems: 3,
  });
  addSectionTitle(slide, "Pricing recommendations", 6.88, 4.15, 3.3);
  addBulletList(slide, data.analysis.revenueStrategy.pricingRecommendations, {
    x: 6.88,
    y: 4.67,
    w: 5.45,
    h: 1.6,
    fontSize: 15,
    maxItems: 3,
  });
  addFooter(slide, data.company.companyName, page);
}

export function createMarketingSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Trust-led acquisition can lower CAC while sharpening category differentiation",
    "Marketing strategy",
  );
  const channels = data.analysis.marketingStrategy.channels.slice(0, 5);
  slide.addChart(pptx.ChartType.bar, [{
    name: "Effectiveness",
    labels: channels.map((item) => item.name),
    values: channels.map((item) => item.effectiveness),
  }], {
    x: 0.68,
    y: 1.84,
    w: 5.7,
    h: 4.72,
    catAxisLabelFontSize: 11,
    valAxisLabelFontSize: 9,
    valAxisMinVal: 0,
    valAxisMaxVal: 100,
    showLegend: false,
    showValue: true,
    chartColors: [colors.blue],
    valGridLine: { color: "E6EBEF", size: 1 },
    border: { color: colors.line, pt: 0.5 },
  });
  const rightX = 6.75;
  addSectionTitle(slide, "Positioning", rightX, 1.9, 2.2);
  slide.addText(data.analysis.marketingStrategy.positioningStrategy, {
    x: rightX,
    y: 2.38,
    w: 5.65,
    h: 0.86,
    fontFace: fonts.body,
    fontSize: 15,
    color: colors.ink,
    margin: 0,
    fit: "shrink",
  });
  addSectionTitle(slide, "Messaging angle", rightX, 3.53, 2.8);
  slide.addText(data.analysis.marketingStrategy.messagingStrategy, {
    x: rightX,
    y: 4.0,
    w: 5.65,
    h: 0.82,
    fontFace: fonts.body,
    fontSize: 15,
    color: colors.ink,
    margin: 0,
    fit: "shrink",
  });
  addSectionTitle(slide, "Customer acquisition", rightX, 5.04, 3.2);
  addBulletList(slide, data.analysis.marketingStrategy.acquisitionStrategy, {
    x: rightX,
    y: 5.5,
    w: 5.65,
    h: 1.05,
    fontSize: 14,
    maxItems: 2,
  });
  addFooter(slide, data.company.companyName, page);
}

export function createCompetitiveSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Specialization and customer proof can offset larger competitors' distribution advantage",
    "Competitive landscape",
  );
  const competitors = data.analysis.corporateStrategy.competitors.slice(0, 5);
  slide.addChart(pptx.ChartType.bar, [
    {
      name: "Market strength",
      labels: competitors.map((item) => item.name),
      values: competitors.map((item) => item.marketStrength),
    },
    {
      name: "Differentiation",
      labels: competitors.map((item) => item.name),
      values: competitors.map((item) => item.differentiation),
    },
  ], {
    x: 0.68,
    y: 1.85,
    w: 6.15,
    h: 4.72,
    catAxisLabelFontSize: 10,
    valAxisLabelFontSize: 9,
    valAxisMinVal: 0,
    valAxisMaxVal: 100,
    showLegend: true,
    legendPos: "b",
    legendFontSize: 9,
    chartColors: [colors.navy, colors.gold],
    valGridLine: { color: "E6EBEF", size: 1 },
    border: { color: colors.line, pt: 0.5 },
  });
  addSectionTitle(slide, "Competitive advantages", 7.18, 1.95, 4.8);
  addBulletList(slide, data.analysis.corporateStrategy.recommendations, {
    x: 7.18,
    y: 2.48,
    w: 5.15,
    h: 1.52,
    fontSize: 15,
    maxItems: 3,
  });
  addSectionTitle(slide, "Competitive threats", 7.18, 4.28, 4.4, colors.red);
  addBulletList(slide, data.analysis.corporateStrategy.strategicThreats, {
    x: 7.18,
    y: 4.82,
    w: 5.15,
    h: 1.55,
    fontSize: 15,
    maxItems: 3,
  });
  addFooter(slide, data.company.companyName, page);
}

export function createSwotSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Commercial strengths can be converted into advantage if execution risks are contained",
    "SWOT analysis",
  );
  addSwotTable(pptx, slide, data.analysis.swot);
  addFooter(slide, data.company.companyName, page);
}

export function createOperationsSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Standardized workflows and targeted automation can unlock operating leverage",
    "Operations improvement",
  );
  const columns = [
    ["Workflow improvements", data.analysis.operationsImprovement.workflowImprovements, colors.blue],
    ["Automation opportunities", data.analysis.operationsImprovement.automationOpportunities, colors.teal],
    ["Process improvements", data.analysis.operationsImprovement.processImprovements, colors.gold],
  ] as const;
  columns.forEach(([title, items, accent], index) => {
    const x = 0.68 + index * 4.08;
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y: 1.85,
      w: 3.76,
      h: 4.82,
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
    slide.addText(`0${index + 1}`, {
      x: x + 0.25,
      y: 2.25,
      w: 0.55,
      h: 0.34,
      fontFace: fonts.heading,
      fontSize: 24,
      bold: true,
      color: accent,
      margin: 0,
    });
    addSectionTitle(slide, title, x + 0.25, 2.88, 3.2);
    addBulletList(slide, items, {
      x: x + 0.25,
      y: 3.62,
      w: 3.2,
      h: 2.25,
      fontSize: 15,
      maxItems: 4,
    });
  });
  addFooter(slide, data.company.companyName, page);
}

export function createPartnershipSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Partner channels can add trusted distribution without proportional acquisition spend",
    "Partnership opportunities",
  );
  slide.addTable([
    [
      { text: "Recommended partner", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Type", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Partnership rationale", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Business value created", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
    ],
    ...data.analysis.partnershipOpportunities.slice(0, 6).map((item) => [
      { text: item.partnerType },
      { text: item.category },
      { text: item.rationale },
      { text: item.valueCreated },
    ]),
  ], {
    x: 0.68,
    y: 1.85,
    w: 11.97,
    h: 4.85,
    colW: [2.3, 1.35, 4.0, 4.32],
    rowH: 0.68,
    border: { type: "solid", color: colors.line, pt: 0.6 },
    fill: { color: colors.white },
    color: colors.ink,
    fontFace: fonts.body,
    fontSize: 12,
    margin: 0.08,
    valign: "middle",
  });
  addFooter(slide, data.company.companyName, page);
}

export function createKpiSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Unit economics and retention metrics should govern capital allocation",
    "KPI dashboard",
  );
  addKpiTable(slide, data.analysis.kpis);
  addFooter(slide, data.company.companyName, page);
}

export function createActionPlanSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Validate the commercial thesis before scaling investment",
    "30 / 60 / 90 day action plan",
  );
  addActionPlanTable(pptx, slide, data.analysis.actionPlan);
  addFooter(slide, data.company.companyName, page);
}

export function createRiskSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  addHeader(
    pptx,
    slide,
    "Execution capacity and premature scaling are the most material risks",
    "Risk analysis",
  );
  const risks = data.analysis.riskAnalysis.risks.slice(0, 6);
  slide.addTable([
    [
      { text: "Key risk", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Category", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Severity", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
      { text: "Mitigation strategy", options: { bold: true, color: colors.white, fill: { color: colors.navy } } },
    ],
    ...risks.map((risk) => [
      { text: risk.risk },
      { text: risk.category },
      { text: severity(risk.likelihood, risk.impact) },
      { text: risk.mitigation },
    ]),
  ], {
    x: 0.68,
    y: 1.85,
    w: 11.97,
    h: 4.85,
    colW: [3.2, 1.45, 1.2, 6.12],
    rowH: 0.68,
    border: { type: "solid", color: colors.line, pt: 0.6 },
    fill: { color: colors.white },
    color: colors.ink,
    fontFace: fonts.body,
    fontSize: 12,
    margin: 0.08,
    valign: "middle",
  });
  addFooter(slide, data.company.companyName, page);
}

export function createFinalRecommendationSlide(
  pptx: PptxGenJS,
  data: StrategyDeckData,
  page: number,
) {
  const slide = pptx.addSlide();
  slide.background = { color: colors.navy };
  slide.addText("FINAL RECOMMENDATION", {
    x: 0.86,
    y: 0.72,
    w: 4.5,
    h: 0.22,
    fontFace: fonts.body,
    fontSize: 9,
    bold: true,
    color: "A9BBC9",
    charSpacing: 1.6,
    margin: 0,
  });
  slide.addText(data.analysis.recommendation, {
    x: 0.86,
    y: 1.48,
    w: 5.4,
    h: 0.78,
    fontFace: fonts.heading,
    fontSize: 50,
    bold: true,
    color: data.analysis.recommendation === "Invest" ? "72C7A7" : "E4B768",
    margin: 0,
  });
  slide.addText(`${data.analysis.finalStrategicScore}/100`, {
    x: 10.1,
    y: 1.55,
    w: 2.3,
    h: 0.55,
    fontFace: fonts.heading,
    fontSize: 32,
    bold: true,
    color: colors.white,
    align: "right",
    margin: 0,
  });
  slide.addText(data.analysis.recommendationRationale, {
    x: 0.86,
    y: 2.58,
    w: 11.55,
    h: 1.0,
    fontFace: fonts.body,
    fontSize: 20,
    bold: true,
    color: "D4DFE7",
    margin: 0,
    fit: "shrink",
  });
  addSectionTitle(slide, "Expected business impact", 0.86, 4.1, 4.2, colors.white);
  addBulletList(slide, data.analysis.expectedBusinessImpact, {
    x: 0.86,
    y: 4.67,
    w: 5.6,
    h: 1.5,
    fontSize: 16,
    color: "D4DFE7",
    maxItems: 4,
  });
  addSectionTitle(slide, "Next step", 7.15, 4.1, 2.2, colors.white);
  slide.addText(data.analysis.executiveSummary.immediateRecommendation, {
    x: 7.15,
    y: 4.67,
    w: 5.2,
    h: 1.35,
    fontFace: fonts.body,
    fontSize: 18,
    bold: true,
    color: "D4DFE7",
    margin: 0,
    fit: "shrink",
  });
  addFooter(slide, data.company.companyName, page);
}

