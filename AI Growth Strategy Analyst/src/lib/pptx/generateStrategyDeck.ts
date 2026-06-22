import PptxGenJS from "pptxgenjs";

import { normalizeStrategyDeckData } from "@/lib/pptx/normalize";
import {
  createActionPlanSlide,
  createBusinessModelSlide,
  createCompetitiveSlide,
  createExecutiveSummarySlide,
  createFinalRecommendationSlide,
  createKpiSlide,
  createMarketingSlide,
  createOperationsSlide,
  createPartnershipSlide,
  createRevenueSlide,
  createRiskSlide,
  createSwotSlide,
  createTitleSlide,
} from "@/lib/pptx/slides";
import { PPTX_THEME } from "@/lib/pptx/theme";

export async function generateStrategyDeck(
  company: unknown,
  analysis: unknown,
): Promise<Uint8Array> {
  const data = normalizeStrategyDeckData(company, analysis);
  const pptx = new PptxGenJS();

  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "AI Growth Strategy Analyst";
  pptx.company = data.company.companyName;
  pptx.subject = "AI Growth Strategy Analysis";
  pptx.title = `${data.company.companyName} AI Growth Strategy Analysis`;
  pptx.theme = {
    headFontFace: PPTX_THEME.fonts.heading,
    bodyFontFace: PPTX_THEME.fonts.body,
  };
  pptx.defineSlideMaster({
    title: "CONSULTING",
    background: { color: PPTX_THEME.colors.white },
    objects: [],
    slideNumber: {
      x: 12.03,
      y: 7.1,
      w: 0.6,
      h: 0.18,
      fontFace: PPTX_THEME.fonts.body,
      fontSize: 8,
      color: PPTX_THEME.colors.muted,
      align: "right",
    },
  });

  createTitleSlide(pptx, data);
  createExecutiveSummarySlide(pptx, data, 2);
  createBusinessModelSlide(pptx, data, 3);
  createRevenueSlide(pptx, data, 4);
  createMarketingSlide(pptx, data, 5);
  createCompetitiveSlide(pptx, data, 6);
  createSwotSlide(pptx, data, 7);
  createOperationsSlide(pptx, data, 8);
  createPartnershipSlide(pptx, data, 9);
  createKpiSlide(pptx, data, 10);
  createActionPlanSlide(pptx, data, 11);
  createRiskSlide(pptx, data, 12);
  createFinalRecommendationSlide(pptx, data, 13);

  const output = await pptx.write({
    outputType: "uint8array",
    compression: true,
  });
  return output as Uint8Array;
}
