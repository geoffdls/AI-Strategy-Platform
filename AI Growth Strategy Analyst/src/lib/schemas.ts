import { z } from "zod";

export const companyTypes = [
  "Startup",
  "Existing Business",
  "SaaS",
  "E-commerce",
  "Small Business",
  "Local Business",
  "Personal Brand",
  "Enterprise Company",
  "Other",
] as const;

export const companyStages = [
  "Idea",
  "Startup",
  "Small Business",
  "Growing Company",
  "Established Company",
] as const;

export const companyInputSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  industry: z.string().min(2, "Industry is required"),
  companyType: z.enum(companyTypes),
  companyStage: z.enum(companyStages),
  companyDescription: z.string().min(30, "Add at least 30 characters"),
  targetCustomers: z.string().min(10, "Describe the target customer"),
  currentRevenueModel: z.string().min(5, "Describe the revenue model"),
  currentMarketingChannels: z.string().min(3, "Add at least one channel"),
  businessGoals: z.string().min(10, "Describe the business goals"),
  biggestChallenges: z.string().min(10, "Describe the biggest challenges"),
  competitors: z.string().min(2, "Add competitors or write “Unknown”"),
  geographicMarket: z.string().min(2, "Geographic market is required"),
  currentMonthlyRevenue: z.string().optional(),
  websiteUrl: z.union([z.literal(""), z.string().url("Enter a valid URL")]).optional(),
  additionalNotes: z.string().optional(),
});

const priorityItemSchema = z.object({
  name: z.string(),
  score: z.number().min(0).max(100),
  impact: z.enum(["Low", "Medium", "High", "Very High"]),
  effort: z.enum(["Low", "Medium", "High"]),
  rationale: z.string(),
});

const managementPrioritySchema = z.object({
  title: z.string(),
  whyItMatters: z.string(),
  supportingInsight: z.string(),
  actionSteps: z.array(z.string()).min(2),
  expectedImpact: z.string(),
  timeline: z.string(),
  difficulty: z.enum(["Low", "Medium", "High"]),
  riskIfIgnored: z.string(),
});

export const strategyAnalysisSchema = z.object({
  strategicScore: z.number().min(1).max(100),
  scoreReasoning: z.string(),
  researchSummary: z.object({
    similarCompanies: z.array(z.string()),
    competitorInsights: z.string(),
    industryBenchmarks: z.string(),
    marketTrends: z.string(),
  }),
  sixMonthRevenueForecast: z.array(
    z.object({
      month: z.string(),
      revenue: z.number().min(0),
    }),
  ).length(6),
  forecastAssumptions: z.string(),
  managementPriorities: z.array(managementPrioritySchema).min(3).max(5),
  executiveSummary: z.object({
    companyOverview: z.string(),
    biggestOpportunity: z.string(),
    biggestWeakness: z.string(),
    immediateRecommendation: z.string(),
    topPriorities: z.array(z.string()).min(3).max(5),
  }),
  businessModelAnalysis: z.object({
    currentModel: z.string(),
    weaknesses: z.array(z.string()),
    improvements: z.array(z.string()),
  }),
  revenueStrategy: z.object({
    opportunities: z.array(priorityItemSchema).min(3),
    newRevenueStreams: z.array(z.string()),
    pricingRecommendations: z.array(z.string()),
    monetizationIdeas: z.array(z.string()),
    upsellOpportunities: z.array(z.string()),
    recurringRevenueOpportunities: z.array(z.string()),
  }),
  marketingStrategy: z.object({
    channels: z.array(
      z.object({
        name: z.string(),
        effectiveness: z.number().min(0).max(100),
        costEfficiency: z.number().min(0).max(100),
        recommendation: z.string(),
      }),
    ),
    acquisitionStrategy: z.array(z.string()),
    contentStrategy: z.array(z.string()),
    positioningStrategy: z.string(),
    messagingStrategy: z.string(),
    retentionStrategy: z.array(z.string()),
    brandDifferentiation: z.string(),
  }),
  corporateStrategy: z.object({
    competitors: z.array(
      z.object({
        name: z.string(),
        marketStrength: z.number().min(0).max(100),
        differentiation: z.number().min(0).max(100),
        strategicNote: z.string(),
      }),
    ),
    marketPositioning: z.string(),
    growthOpportunities: z.array(priorityItemSchema),
    expansionOpportunities: z.array(z.string()),
    marketEntryOpportunities: z.array(z.string()),
    strategicThreats: z.array(z.string()),
    recommendations: z.array(z.string()),
  }),
  swot: z.object({
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    opportunities: z.array(z.string()),
    threats: z.array(z.string()),
  }),
  operationsImprovement: z.object({
    workflowImprovements: z.array(z.string()),
    automationOpportunities: z.array(z.string()),
    processImprovements: z.array(z.string()),
    bottlenecks: z.array(z.string()),
    efficiencyImprovements: z.array(z.string()),
    aiImplementationOpportunities: z.array(z.string()),
  }),
  customerSegments: z.array(
    z.object({
      name: z.string(),
      valuePotential: z.enum(["Low", "Medium", "High", "Very High"]),
      needs: z.string(),
      strategy: z.string(),
    }),
  ),
  partnershipOpportunities: z.array(
    z.object({
      partnerType: z.string(),
      category: z.enum([
        "Strategic",
        "Channel",
        "Sponsorship",
        "Distribution",
        "Brand Collaboration",
      ]),
      rationale: z.string(),
      valueCreated: z.string(),
    }),
  ),
  kpis: z.array(
    z.object({
      name: z.string(),
      importance: z.number().min(1).max(100),
      target: z.string(),
      cadence: z.string(),
      definition: z.string(),
    }),
  ),
  actionPlan: z.object({
    first30Days: z.array(z.string()),
    next60Days: z.array(z.string()),
    next90Days: z.array(z.string()),
  }),
  riskAnalysis: z.object({
    risks: z.array(
      z.object({
        risk: z.string(),
        category: z.enum([
          "Business",
          "Market",
          "Operational",
          "Financial",
          "Competitive",
        ]),
        likelihood: z.number().min(1).max(100),
        impact: z.number().min(1).max(100),
        mitigation: z.string(),
      }),
    ),
  }),
  visualizations: z.object({
    revenueOpportunities: z.array(
      z.object({
        revenueStream: z.string(),
        score: z.number().min(1).max(100),
      }),
    ).min(4),
    marketingChannels: z.array(
      z.object({
        channel: z.string(),
        roiScore: z.number().min(1).max(100),
      }),
    ).min(5),
    kpiImportance: z.array(
      z.object({
        kpi: z.string(),
        importance: z.number().min(1).max(100),
      }),
    ).min(5),
    competitivePosition: z.array(
      z.object({
        category: z.string(),
        company: z.number().min(1).max(100),
        competitorA: z.number().min(1).max(100),
        competitorB: z.number().min(1).max(100),
      }),
    ).min(6),
    growthOpportunities: z.array(
      z.object({
        opportunity: z.string(),
        score: z.number().min(1).max(100),
      }),
    ).min(4),
    riskScores: z.array(
      z.object({
        riskCategory: z.string(),
        score: z.number().min(1).max(100),
      }),
    ).min(5),
    revenueForecast: z.array(
      z.object({
        month: z.string(),
        revenue: z.number().min(0),
      }),
    ).min(6),
    customerSegments: z.array(
      z.object({
        segment: z.string(),
        percentage: z.number().min(1).max(100),
      }),
    ).min(3),
    marketOpportunityMatrix: z.array(
      z.object({
        opportunity: z.string(),
        marketSize: z.number().min(1).max(100),
        easeOfEntry: z.number().min(1).max(100),
      }),
    ).min(4),
  }),
  finalStrategicScore: z.number().min(1).max(100),
  recommendation: z.enum(["Invest", "Improve", "Pivot", "Avoid"]),
  recommendationRationale: z.string(),
  expectedBusinessImpact: z.array(z.string()),
});

export type CompanyInput = z.infer<typeof companyInputSchema>;
export type StrategyAnalysis = z.infer<typeof strategyAnalysisSchema>;
export type BaseStrategyAnalysis = Omit<
  StrategyAnalysis,
  | "strategicScore"
  | "scoreReasoning"
  | "researchSummary"
  | "sixMonthRevenueForecast"
  | "forecastAssumptions"
  | "managementPriorities"
>;
