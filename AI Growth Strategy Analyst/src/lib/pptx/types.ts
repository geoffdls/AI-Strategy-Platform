export interface DeckCompany {
  companyName: string;
  industry: string;
  companyType: string;
  companyDescription: string;
  targetCustomers: string;
  currentRevenueModel: string;
  currentMarketingChannels: string;
  businessGoals: string;
  biggestChallenges: string;
  competitors: string;
  geographicMarket: string;
  currentMonthlyRevenue: string;
  websiteUrl: string;
  additionalNotes: string;
}

export interface DeckPriority {
  name: string;
  score: number;
  rationale: string;
}

export interface DeckAnalysis {
  executiveSummary: {
    companyOverview: string;
    biggestOpportunity: string;
    biggestWeakness: string;
    immediateRecommendation: string;
    topPriorities: string[];
  };
  businessModelAnalysis: {
    currentModel: string;
    weaknesses: string[];
    improvements: string[];
  };
  revenueStrategy: {
    opportunities: DeckPriority[];
    newRevenueStreams: string[];
    pricingRecommendations: string[];
    monetizationIdeas: string[];
  };
  marketingStrategy: {
    channels: Array<{ name: string; effectiveness: number; recommendation: string }>;
    acquisitionStrategy: string[];
    positioningStrategy: string;
    messagingStrategy: string;
    brandDifferentiation: string;
  };
  corporateStrategy: {
    competitors: Array<{
      name: string;
      marketStrength: number;
      differentiation: number;
      strategicNote: string;
    }>;
    marketPositioning: string;
    strategicThreats: string[];
    recommendations: string[];
  };
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  operationsImprovement: {
    workflowImprovements: string[];
    automationOpportunities: string[];
    processImprovements: string[];
  };
  partnershipOpportunities: Array<{
    partnerType: string;
    category: string;
    rationale: string;
    valueCreated: string;
  }>;
  kpis: Array<{
    name: string;
    importance: number;
    target: string;
    cadence: string;
    definition: string;
  }>;
  actionPlan: {
    first30Days: string[];
    next60Days: string[];
    next90Days: string[];
  };
  riskAnalysis: {
    risks: Array<{
      risk: string;
      category: string;
      likelihood: number;
      impact: number;
      mitigation: string;
    }>;
  };
  finalStrategicScore: number;
  recommendation: string;
  recommendationRationale: string;
  expectedBusinessImpact: string[];
}

export interface StrategyDeckData {
  company: DeckCompany;
  analysis: DeckAnalysis;
}
