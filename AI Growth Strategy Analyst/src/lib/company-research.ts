import { openai, type OpenAILanguageModelResponsesOptions } from "@ai-sdk/openai";
import { generateText } from "ai";

import type { CompanyInput } from "@/lib/schemas";
import { comparableResearchSummary } from "@/lib/strategy-calibration";

export interface CompanyResearch {
  memo: string;
  sourceUrls: string[];
  usedLiveResearch: boolean;
}

function fallbackMemo(input: CompanyInput) {
  const fallback = comparableResearchSummary(input);
  return [
    "RESEARCH STATUS: Live web research was unavailable. Use comparable-industry assumptions and label them as such.",
    `SIMILAR COMPANIES: ${fallback.similarCompanies.join(", ")}`,
    `COMPETITOR CONTEXT: ${fallback.competitorInsights}`,
    `INDUSTRY BENCHMARKS: ${fallback.industryBenchmarks}`,
    `MARKET TRENDS: ${fallback.marketTrends}`,
  ].join("\n");
}

export async function researchCompany(input: CompanyInput): Promise<CompanyResearch> {
  try {
    const result = await generateText({
      model: openai.responses(process.env.OPENAI_RESEARCH_MODEL || process.env.OPENAI_MODEL || "gpt-5-mini"),
      tools: {
        web_search: openai.tools.webSearch({
          externalWebAccess: true,
          searchContextSize: "medium",
        }),
      },
      toolChoice: { type: "tool", toolName: "web_search" },
      providerOptions: {
        openai: {
          store: false,
          maxToolCalls: 5,
        } satisfies OpenAILanguageModelResponsesOptions,
      },
      prompt: `Research the current market context for this company before a strategy analysis.

Company: ${input.companyName}
Website: ${input.websiteUrl || "Not provided"}
Industry: ${input.industry}
Geography: ${input.geographicMarket}
Stage: ${input.companyStage}
Business model: ${input.currentRevenueModel}
Target customers: ${input.targetCustomers}
Named competitors: ${input.competitors}

Find current, decision-relevant evidence about:
1. The company itself, if it can be identified reliably.
2. Similar companies and the supplied competitors.
3. Credible industry revenue or operating benchmarks.
4. Current market trends, customer acquisition channels, pricing, and revenue models.
5. Common growth strategies and risks for a ${input.companyStage.toLowerCase()} company in this market.

Do not assume a search result refers to this company when the name is ambiguous. Clearly distinguish verified company facts from comparable-company evidence and broader industry assumptions. Produce a concise research memo for another strategy model; include source-backed facts and avoid unsupported numerical claims.`,
    });

    const sourceUrls = result.sources.flatMap((source) => {
      if ("url" in source && typeof source.url === "string") return [source.url];
      return [];
    });

    return {
      memo: `${result.text}\n\nSOURCE URLS:\n${sourceUrls.join("\n") || "No source URLs returned."}`,
      sourceUrls,
      usedLiveResearch: true,
    };
  } catch (error) {
    console.error(`Live research failed for ${input.companyName}; using comparable assumptions.`, error);
    return {
      memo: fallbackMemo(input),
      sourceUrls: [],
      usedLiveResearch: false,
    };
  }
}
