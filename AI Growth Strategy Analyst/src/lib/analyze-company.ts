import { openai, type OpenAILanguageModelResponsesOptions } from "@ai-sdk/openai";
import { generateText, Output } from "ai";

import { researchCompany } from "@/lib/company-research";
import { createCompanySpecificAnalysis } from "@/lib/local-analysis";
import {
  companyInputSchema,
  strategyAnalysisSchema,
  type CompanyInput,
  type StrategyAnalysis,
} from "@/lib/schemas";
import { calibrateAnalysis, comparableResearchSummary } from "@/lib/strategy-calibration";

const SYSTEM_PROMPT = `You are a senior corporate strategy consultant combining the rigor of a top-tier strategy firm with practical operator experience.

Create a fresh, company-specific, evidence-minded business strategy based only on the supplied company context. Never recycle a generic company analysis. Do not invent factual market sizes, financial history, customer counts, or competitor claims. When information is incomplete, frame recommendations as hypotheses to validate.

Rules:
- Name the analyzed company throughout the report and make every major insight traceable to its supplied facts.
- Explicitly analyze the supplied revenue model, marketing channels, business challenges, named competitors, target customers, and geography.
- AI recommendations must identify concrete workflows, decisions, or customer interactions where AI creates value for this specific company.
- Avoid generic advice. Every recommendation must connect to the company's business model, customers, goals, geography, constraints, channels, or competitors.
- Use concise executive language. Do not use markdown.
- Prioritize profitable, defensible growth over vanity metrics.
- Scores must be internally consistent and realistically differentiated.
- A pre-revenue company must not receive a strong score merely because the idea sounds attractive. Separate potential from demonstrated traction.
- Forecasts must begin at the entered monthly revenue and remain conservative. Never convert pipeline, users, reach, or market size into revenue without evidence.
- Management priorities must include a company-specific rationale, market or competitor evidence, concrete actions, expected impact, timeline, difficulty, and risk if ignored.
- Make the 30/60/90 plan sequenced, measurable, and operational.
- The final recommendation must be one of Invest, Improve, Pivot, or Avoid.`;

export async function analyzeCompany(
  rawInput: CompanyInput,
): Promise<{ analysis: StrategyAnalysis; mode: "live" | "local" }> {
  const input = companyInputSchema.parse(rawInput);

  if (!process.env.OPENAI_API_KEY) {
    return { analysis: createCompanySpecificAnalysis(input), mode: "local" };
  }

  try {
    const research = await researchCompany(input);
    const { output } = await generateText({
      model: openai.responses(process.env.OPENAI_MODEL || "gpt-5-mini"),
      output: Output.object({
        schema: strategyAnalysisSchema,
        name: "company_strategy_analysis",
        description:
          "A complete consulting-grade strategic analysis for the supplied company.",
      }),
      providerOptions: {
        openai: {
          store: false,
        } satisfies OpenAILanguageModelResponsesOptions,
      },
      system: SYSTEM_PROMPT,
      prompt: `Create a new strategy analysis exclusively for "${input.companyName}".

COMPANY NAME: ${input.companyName}
INDUSTRY: ${input.industry}
COMPANY TYPE: ${input.companyType}
COMPANY STAGE: ${input.companyStage}
DESCRIPTION: ${input.companyDescription}
TARGET CUSTOMERS: ${input.targetCustomers}
CURRENT REVENUE MODEL: ${input.currentRevenueModel}
CURRENT MARKETING CHANNELS: ${input.currentMarketingChannels}
BUSINESS GOALS: ${input.businessGoals}
BIGGEST CHALLENGES: ${input.biggestChallenges}
NAMED COMPETITORS: ${input.competitors}
GEOGRAPHIC MARKET: ${input.geographicMarket}
CURRENT MONTHLY REVENUE: ${input.currentMonthlyRevenue || "Not provided"}
WEBSITE: ${input.websiteUrl || "Not provided"}
ADDITIONAL NOTES: ${input.additionalNotes || "None"}

CURRENT RESEARCH MEMO
${research.memo}

This response must be unmistakably about ${input.companyName}. Specifically explain how its current revenue model can improve, which supplied marketing channels deserve investment, how it should respond to its named competitors and challenges, and which AI applications fit its actual workflows. Use the research memo when it contains reliable evidence. If live research was unavailable or the exact company could not be verified, explicitly say the conclusions use comparable-industry assumptions. Do not substitute a sample company or reusable placeholder narrative.

SCORING AND FORECAST RULES
- Assess revenue traction, market size, business-model clarity, customer demand, competitive position, operational risk, marketing effectiveness, growth potential, AI opportunity, and idea quality.
- Treat $0 monthly revenue as pre-revenue. Do not award a high score without demonstrated paid demand.
- sixMonthRevenueForecast must contain Month 1 through Month 6 and Month 1 must equal the entered current monthly revenue.
- Use conservative assumptions appropriate to the company stage and risks.
- Explain forecast assumptions and do not represent unverified targets as forecast revenue.
- Populate managementPriorities with four highly specific priorities. Each must use all requested fields, including supporting evidence and risk if ignored.

Important: create at least 4 revenue opportunities, 4 growth opportunities, 5 marketing channels, 4 customer segments, 4 partnerships, 6 KPIs, and 5 risks.

Populate every visualizations array with chart-ready data. Use six months for revenueForecast. Customer segment percentages should total approximately 100. Competitive position must contain Brand Strength, Pricing, Product Quality, Distribution, Customer Loyalty, and Market Awareness. Use the two most relevant named competitors for competitorA and competitorB scoring. Keep recommendations implementation-ready.`,
    });

    const parsed = strategyAnalysisSchema.parse(output);
    const calibrated = calibrateAnalysis(
      input,
      parsed,
      research.usedLiveResearch ? parsed.researchSummary : comparableResearchSummary(input),
    );

    return { analysis: strategyAnalysisSchema.parse(calibrated), mode: "live" };
  } catch (error) {
    console.error(`OpenAI analysis failed for ${input.companyName}.`, error);
    throw new Error(`AI analysis failed for ${input.companyName}. Please try again.`);
  }
}
