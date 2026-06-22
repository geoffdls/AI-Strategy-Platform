import type { DeckAnalysis, DeckCompany, StrategyDeckData } from "@/lib/pptx/types";

const NOT_PROVIDED = "Not provided";

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function text(value: unknown, fallback = NOT_PROVIDED): string {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function number(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function list(value: unknown): string[] {
  if (!Array.isArray(value)) return [NOT_PROVIDED];
  const values = value.map((item) => text(item, "")).filter(Boolean);
  return values.length ? values : [NOT_PROVIDED];
}

function objectList(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.map(record).filter((item) => Object.keys(item).length) : [];
}

export function normalizeStrategyDeckData(
  rawCompany: unknown,
  rawAnalysis: unknown,
): StrategyDeckData {
  const companySource = record(rawCompany);
  const analysisSource = record(rawAnalysis);
  const executive = record(analysisSource.executiveSummary);
  const businessModel = record(analysisSource.businessModelAnalysis);
  const revenue = record(analysisSource.revenueStrategy);
  const marketing = record(analysisSource.marketingStrategy);
  const corporate = record(analysisSource.corporateStrategy);
  const swot = record(analysisSource.swot);
  const operations = record(analysisSource.operationsImprovement);
  const actionPlan = record(analysisSource.actionPlan);
  const riskAnalysis = record(analysisSource.riskAnalysis);

  const company: DeckCompany = {
    companyName: text(companySource.companyName, "Company"),
    industry: text(companySource.industry),
    companyType: text(companySource.companyType),
    companyDescription: text(companySource.companyDescription),
    targetCustomers: text(companySource.targetCustomers),
    currentRevenueModel: text(companySource.currentRevenueModel),
    currentMarketingChannels: text(companySource.currentMarketingChannels),
    businessGoals: text(companySource.businessGoals),
    biggestChallenges: text(companySource.biggestChallenges),
    competitors: text(companySource.competitors),
    geographicMarket: text(companySource.geographicMarket),
    currentMonthlyRevenue: text(companySource.currentMonthlyRevenue),
    websiteUrl: text(companySource.websiteUrl),
    additionalNotes: text(companySource.additionalNotes),
  };

  const analysis: DeckAnalysis = {
    executiveSummary: {
      companyOverview: text(executive.companyOverview),
      biggestOpportunity: text(executive.biggestOpportunity),
      biggestWeakness: text(executive.biggestWeakness),
      immediateRecommendation: text(executive.immediateRecommendation),
      topPriorities: list(executive.topPriorities),
    },
    businessModelAnalysis: {
      currentModel: text(businessModel.currentModel),
      weaknesses: list(businessModel.weaknesses),
      improvements: list(businessModel.improvements),
    },
    revenueStrategy: {
      opportunities: objectList(revenue.opportunities).map((item) => ({
        name: text(item.name),
        score: number(item.score),
        rationale: text(item.rationale),
      })),
      newRevenueStreams: list(revenue.newRevenueStreams),
      pricingRecommendations: list(revenue.pricingRecommendations),
      monetizationIdeas: list(revenue.monetizationIdeas),
    },
    marketingStrategy: {
      channels: objectList(marketing.channels).map((item) => ({
        name: text(item.name),
        effectiveness: number(item.effectiveness),
        recommendation: text(item.recommendation),
      })),
      acquisitionStrategy: list(marketing.acquisitionStrategy),
      positioningStrategy: text(marketing.positioningStrategy),
      messagingStrategy: text(marketing.messagingStrategy),
      brandDifferentiation: text(marketing.brandDifferentiation),
    },
    corporateStrategy: {
      competitors: objectList(corporate.competitors).map((item) => ({
        name: text(item.name),
        marketStrength: number(item.marketStrength),
        differentiation: number(item.differentiation),
        strategicNote: text(item.strategicNote),
      })),
      marketPositioning: text(corporate.marketPositioning),
      strategicThreats: list(corporate.strategicThreats),
      recommendations: list(corporate.recommendations),
    },
    swot: {
      strengths: list(swot.strengths),
      weaknesses: list(swot.weaknesses),
      opportunities: list(swot.opportunities),
      threats: list(swot.threats),
    },
    operationsImprovement: {
      workflowImprovements: list(operations.workflowImprovements),
      automationOpportunities: list(operations.automationOpportunities),
      processImprovements: list(operations.processImprovements),
    },
    partnershipOpportunities: objectList(analysisSource.partnershipOpportunities).map((item) => ({
      partnerType: text(item.partnerType),
      category: text(item.category),
      rationale: text(item.rationale),
      valueCreated: text(item.valueCreated),
    })),
    kpis: objectList(analysisSource.kpis).map((item) => ({
      name: text(item.name),
      importance: number(item.importance),
      target: text(item.target),
      cadence: text(item.cadence),
      definition: text(item.definition),
    })),
    actionPlan: {
      first30Days: list(actionPlan.first30Days),
      next60Days: list(actionPlan.next60Days),
      next90Days: list(actionPlan.next90Days),
    },
    riskAnalysis: {
      risks: objectList(riskAnalysis.risks).map((item) => ({
        risk: text(item.risk),
        category: text(item.category),
        likelihood: number(item.likelihood),
        impact: number(item.impact),
        mitigation: text(item.mitigation),
      })),
    },
    finalStrategicScore: Math.max(0, Math.min(100, number(analysisSource.finalStrategicScore))),
    recommendation: text(analysisSource.recommendation, "Improve"),
    recommendationRationale: text(analysisSource.recommendationRationale),
    expectedBusinessImpact: list(analysisSource.expectedBusinessImpact),
  };

  if (!analysis.revenueStrategy.opportunities.length) {
    analysis.revenueStrategy.opportunities = [{ name: NOT_PROVIDED, score: 0, rationale: NOT_PROVIDED }];
  }
  if (!analysis.marketingStrategy.channels.length) {
    analysis.marketingStrategy.channels = [{ name: NOT_PROVIDED, effectiveness: 0, recommendation: NOT_PROVIDED }];
  }
  if (!analysis.corporateStrategy.competitors.length) {
    analysis.corporateStrategy.competitors = [{ name: NOT_PROVIDED, marketStrength: 0, differentiation: 0, strategicNote: NOT_PROVIDED }];
  }
  if (!analysis.partnershipOpportunities.length) {
    analysis.partnershipOpportunities = [{ partnerType: NOT_PROVIDED, category: NOT_PROVIDED, rationale: NOT_PROVIDED, valueCreated: NOT_PROVIDED }];
  }
  if (!analysis.kpis.length) {
    analysis.kpis = [{ name: NOT_PROVIDED, importance: 0, target: NOT_PROVIDED, cadence: NOT_PROVIDED, definition: NOT_PROVIDED }];
  }
  if (!analysis.riskAnalysis.risks.length) {
    analysis.riskAnalysis.risks = [{ risk: NOT_PROVIDED, category: NOT_PROVIDED, likelihood: 0, impact: 0, mitigation: NOT_PROVIDED }];
  }

  return { company, analysis };
}
