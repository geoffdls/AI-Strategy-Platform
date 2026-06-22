import type { BaseStrategyAnalysis, CompanyInput, StrategyAnalysis } from "@/lib/schemas";

type ResearchSummary = StrategyAnalysis["researchSummary"];

function clamp(value: number, minimum = 1, maximum = 100) {
  return Math.min(maximum, Math.max(minimum, Math.round(value)));
}

function splitList(value: string) {
  return value
    .split(/,|;|\band\b/gi)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseMonthlyRevenue(value?: string) {
  if (!value || /pre[- ]?revenue|no revenue|not generating|^0$/i.test(value.trim())) return 0;

  const match = value.replace(/,/g, "").match(/(\d+(?:\.\d+)?)\s*([kmb])?/i);
  if (!match) return 0;

  const multiplier = match[2]?.toLowerCase() === "b"
    ? 1_000_000_000
    : match[2]?.toLowerCase() === "m"
      ? 1_000_000
      : match[2]?.toLowerCase() === "k"
        ? 1_000
        : 1;

  return Math.max(0, Math.round(Number(match[1]) * multiplier));
}

function calculateScore(input: CompanyInput) {
  const revenue = parseMonthlyRevenue(input.currentMonthlyRevenue);
  const channels = splitList(input.currentMarketingChannels);
  const competitors = splitList(input.competitors);
  const fullContext = `${input.companyDescription} ${input.targetCustomers} ${input.currentRevenueModel} ${input.additionalNotes || ""}`;
  const challengeContext = input.biggestChallenges.toLowerCase();
  const modelIsUnclear = /unclear|unknown|not sure|tbd|idea only|no model/i.test(input.currentRevenueModel);
  const evidenceSignals = (fullContext.match(/\b(customers?|clients?|members?|contracts?|orders?|retention|margin|growth|conversion|waitlist|pipeline|arr|mrr)\b/gi) || []).length;

  const revenueTraction = revenue === 0
    ? input.companyStage === "Idea" ? 10 : input.companyStage === "Startup" ? 18 : 24
    : revenue < 5_000 ? 32
      : revenue < 25_000 ? 45
        : revenue < 100_000 ? 61
          : revenue < 500_000 ? 76
            : 88;

  const marketSize = /software|artificial intelligence|health|financial|commerce|cyber|energy/i.test(input.industry)
    ? 76
    : /local|restaurant|coffee|gym|salon/i.test(`${input.industry} ${input.companyType}`)
      ? 53
      : 65;
  const businessModelClarity = modelIsUnclear ? 22 : clamp(45 + Math.min(30, input.currentRevenueModel.length / 3) + (/\b(subscription|membership|service|sales|license|commission|advertising|usage|retainer)\b/i.test(input.currentRevenueModel) ? 12 : 0));
  const customerDemand = clamp(30 + Math.min(24, input.targetCustomers.length / 5) + Math.min(18, evidenceSignals * 4) + (revenue > 0 ? 15 : 0));
  const competitivePosition = clamp(42 + Math.min(16, competitors.length * 4) + (/\b(different|unique|special|premium|proprietary|faster|lower cost|niche)\b/i.test(input.companyDescription) ? 15 : 0) - (/crowded|commodity|undifferentiated/i.test(challengeContext) ? 14 : 0));
  const operationalResilience = clamp(72 - (input.companyStage === "Idea" ? 24 : input.companyStage === "Startup" ? 14 : 4) - (/churn|cash|runway|capacity|inventory|security|compliance|inconsistent|manual/i.test(challengeContext) ? 15 : 0));
  const marketingEffectiveness = clamp(28 + Math.min(35, channels.length * 8) + (revenue > 0 ? 12 : 0) - (/no channel|unknown|not working/i.test(input.currentMarketingChannels) ? 25 : 0));
  const growthPotential = clamp(48 + (marketSize - 50) * 0.35 + (businessModelClarity - 50) * 0.2 + (/\b(grow|expand|scale|launch|increase|reach)\b/i.test(input.businessGoals) ? 12 : 0));
  const aiAdoptionOpportunity = clamp(50 + (/\b(data|workflow|content|support|sales|marketing|operations|research|analysis|software)\b/i.test(fullContext) ? 24 : 8));
  const ideaQuality = clamp(28 + Math.min(20, input.companyDescription.length / 8) + Math.min(18, input.targetCustomers.length / 7) + (modelIsUnclear ? 0 : 16));

  const dimensions = {
    revenueTraction,
    marketSize,
    businessModelClarity,
    customerDemand,
    competitivePosition,
    operationalResilience,
    marketingEffectiveness,
    growthPotential,
    aiAdoptionOpportunity,
    ideaQuality,
  };

  let strategicScore = Object.values(dimensions).reduce((total, value) => total + value, 0) / Object.keys(dimensions).length;

  if (revenue === 0) {
    strategicScore = Math.min(strategicScore, input.companyStage === "Idea" ? 44 : input.companyStage === "Startup" ? 52 : 58);
  }
  if (modelIsUnclear) strategicScore = Math.min(strategicScore, 54);
  if (/no demand|no customers|failing|insolvent|shut down/i.test(challengeContext)) strategicScore = Math.min(strategicScore, 40);

  strategicScore = clamp(strategicScore);

  const scoreReasoning = `${input.companyName} scores ${strategicScore}/100 based on revenue traction (${revenueTraction}), market attractiveness (${marketSize}), business-model clarity (${businessModelClarity}), customer-demand evidence (${customerDemand}), competitive position (${competitivePosition}), operational resilience (${operationalResilience}), marketing effectiveness (${marketingEffectiveness}), growth potential (${growthPotential}), AI applicability (${aiAdoptionOpportunity}), and idea quality (${ideaQuality}). ${revenue === 0 ? `Because ${input.companyName} is currently at $0 monthly revenue, the score is capped until paid demand and repeatable acquisition are demonstrated.` : `The entered monthly revenue of approximately $${revenue.toLocaleString()} provides tangible traction, but the score still reflects the stated risks and execution gaps.`}`;

  return { strategicScore, scoreReasoning, revenue };
}

function buildForecast(input: CompanyInput, strategicScore: number, revenue: number) {
  if (revenue === 0) {
    return {
      forecast: Array.from({ length: 6 }, (_, index) => ({ month: `Month ${index + 1}`, revenue: 0 })),
      assumptions: `${input.companyName} entered $0 current monthly revenue. The base-case forecast therefore remains at $0 until the company validates paid demand; speculative bookings are not presented as revenue. Management should replace this baseline only after signed customers or repeatable transaction evidence exists.`,
    };
  }

  const challengePenalty = /churn|cash|runway|capacity|inventory|declin|loss|inconsistent/i.test(input.biggestChallenges) ? 0.008 : 0;
  const stageAdjustment = input.companyStage === "Startup" ? 0.006 : input.companyStage === "Growing Company" ? 0.004 : input.companyStage === "Established Company" ? -0.002 : 0;
  const scoreGrowth = strategicScore >= 80 ? 0.03 : strategicScore >= 65 ? 0.018 : strategicScore >= 50 ? 0.008 : -0.005;
  const monthlyRate = Math.min(0.04, Math.max(-0.015, scoreGrowth + stageAdjustment - challengePenalty));
  const forecast = Array.from({ length: 6 }, (_, index) => ({
    month: `Month ${index + 1}`,
    revenue: Math.max(0, Math.round(revenue * Math.pow(1 + monthlyRate, index))),
  }));

  return {
    forecast,
    assumptions: `${input.companyName}'s forecast starts at the entered monthly revenue of approximately $${revenue.toLocaleString()}. It applies a conservative ${(monthlyRate * 100).toFixed(1)}% monthly base-case change based on the ${input.companyStage.toLowerCase()} stage, strategic score, business model, and stated challenge of ${input.biggestChallenges.split(/[.;]/)[0].toLowerCase()}. The forecast is directional, excludes unverified market-share assumptions, and should be replaced with cohort and pipeline data when available.`,
  };
}

export function comparableResearchSummary(input: CompanyInput): ResearchSummary {
  const competitors = splitList(input.competitors);
  return {
    similarCompanies: competitors.length ? competitors.slice(0, 4) : [`Comparable ${input.industry} companies in ${input.geographicMarket}`],
    competitorInsights: `Live web research was unavailable. The analysis uses the named alternatives—${competitors.join(", ") || "category leaders and do-it-yourself substitutes"}—as the competitive reference set and treats any unverified claims as hypotheses.`,
    industryBenchmarks: `Comparable-industry assumptions are used for ${input.industry}; no unsupported market size or average revenue figure is asserted.`,
    marketTrends: `The fallback view emphasizes proven demand, channel economics, retention, pricing discipline, and operational capacity for a ${input.companyStage.toLowerCase()} business.`,
  };
}

function buildManagementPriorities(input: CompanyInput, analysis: BaseStrategyAnalysis, research: ResearchSummary) {
  const customers = input.targetCustomers.split(/[.;]/)[0];
  const challenge = input.biggestChallenges.split(/[.;]/)[0];
  const primaryChannel = splitList(input.currentMarketingChannels)[0] || "the highest-intent acquisition channel";
  const competitor = splitList(input.competitors)[0] || "the leading category alternative";
  const coreOpportunity = analysis.revenueStrategy.opportunities[0]?.name || "the highest-priority offer";
  const hasRevenue = parseMonthlyRevenue(input.currentMonthlyRevenue) > 0;

  return [
    {
      title: hasRevenue ? `Improve expansion economics for ${coreOpportunity}` : `Prove paid demand for ${coreOpportunity}`,
      whyItMatters: hasRevenue
        ? `${input.companyName} already has revenue traction, so the priority is to improve retention, expansion, and contribution margin within its ${input.currentRevenueModel.toLowerCase()} model.`
        : `${input.companyName} must connect its ${input.currentRevenueModel.toLowerCase()} model to a repeatable buying trigger among ${customers}.`,
      supportingInsight: research.industryBenchmarks,
      actionSteps: hasRevenue
        ? ["Segment current revenue by customer cohort, margin, retention, and expansion behavior.", `Test ${coreOpportunity} with the highest-value cohort.`, "Set a scale threshold using retention, payback, and contribution margin."]
        : [`Interview 8–12 qualified ${customers} prospects and recent customers.`, "Define one measurable outcome, price point, and proof threshold.", "Run a time-boxed offer test and record conversion, margin, and objections."],
      expectedImpact: hasRevenue ? "Higher-quality recurring growth from the existing customer base." : "A defensible offer decision and clearer evidence of willingness to pay.",
      timeline: "0–30 days",
      difficulty: "Medium" as const,
      riskIfIgnored: hasRevenue ? "Revenue growth may rely on acquisition while avoidable churn and weak expansion suppress enterprise value." : "The company may scale activity around an offer that has not demonstrated durable demand.",
    },
    {
      title: `Fix the constraint: ${challenge}`,
      whyItMatters: `This is the most explicit operating weakness supplied for ${input.companyName} and can erase the value of new demand.`,
      supportingInsight: research.marketTrends,
      actionSteps: ["Assign one accountable owner and baseline the current failure rate.", "Remove the highest-friction handoff or process step.", "Review a leading indicator weekly until the constraint materially improves."],
      expectedImpact: "Higher conversion, retention, or delivery capacity before additional growth spend.",
      timeline: "0–45 days",
      difficulty: "High" as const,
      riskIfIgnored: "Acquisition investment will amplify the existing bottleneck and weaken customer economics.",
    },
    {
      title: `Establish channel economics for ${primaryChannel}`,
      whyItMatters: `${input.companyName} needs evidence that its current marketing mix can acquire ${customers} at a sustainable cost.`,
      supportingInsight: `Competitor context: ${research.competitorInsights}`,
      actionSteps: [`Define qualified conversion events for ${primaryChannel}.`, "Track spend, lead quality, conversion, payback, and retention by source.", "Pause or redesign activity that misses the agreed payback threshold."],
      expectedImpact: "A repeatable acquisition path and lower wasted marketing spend.",
      timeline: "30–60 days",
      difficulty: "Medium" as const,
      riskIfIgnored: "Management may mistake activity or reach for economically viable growth.",
    },
    {
      title: `Create a switching case against ${competitor}`,
      whyItMatters: `${input.companyName} must make its advantage concrete in a market where customers can choose ${competitor} or remain with the status quo.`,
      supportingInsight: research.competitorInsights,
      actionSteps: ["Document the three most common competitive objections.", `Build proof tied to ${customers}' highest-value outcome.`, "Create a comparison narrative, migration path, and first-value milestone."],
      expectedImpact: "Stronger win rates and more disciplined positioning.",
      timeline: "30–90 days",
      difficulty: "Medium" as const,
      riskIfIgnored: "The company will compete on broad claims or price instead of a credible reason to switch.",
    },
  ];
}

export function calibrateAnalysis(
  input: CompanyInput,
  analysis: BaseStrategyAnalysis,
  researchSummary: ResearchSummary = comparableResearchSummary(input),
) {
  const { strategicScore, scoreReasoning, revenue } = calculateScore(input);
  const { forecast, assumptions } = buildForecast(input, strategicScore, revenue);
  const recommendation = strategicScore >= 78 ? "Invest" : strategicScore >= 58 ? "Improve" : strategicScore >= 38 ? "Pivot" : "Avoid";
  const managementPriorities = buildManagementPriorities(input, analysis, researchSummary);

  return {
    ...analysis,
    strategicScore,
    scoreReasoning,
    researchSummary,
    sixMonthRevenueForecast: forecast,
    forecastAssumptions: assumptions,
    managementPriorities,
    executiveSummary: {
      ...analysis.executiveSummary,
      topPriorities: managementPriorities.map((priority) => priority.title),
    },
    visualizations: {
      ...analysis.visualizations,
      revenueForecast: forecast,
    },
    finalStrategicScore: strategicScore,
    recommendation,
    recommendationRationale: `${scoreReasoning} The resulting recommendation is ${recommendation}; investment should be gated by the management priorities and forecast assumptions shown in this report.`,
  } satisfies StrategyAnalysis;
}
