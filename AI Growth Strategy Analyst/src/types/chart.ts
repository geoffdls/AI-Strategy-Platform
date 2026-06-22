export interface RevenueOpportunityData {
  revenueStream: string;
  score: number;
}

export interface MarketingChannelData {
  channel: string;
  roiScore: number;
}

export interface KPIImportanceData {
  kpi: string;
  importance: number;
}

export interface CompetitivePositionData {
  category: string;
  company: number;
  competitorA: number;
  competitorB: number;
}

export interface GrowthOpportunityData {
  opportunity: string;
  score: number;
}

export interface RiskScoreData {
  riskCategory: string;
  score: number;
}

export interface RevenueForecastData {
  month: string;
  revenue: number;
}

export interface CustomerSegmentData {
  segment: string;
  percentage: number;
}

export interface MarketOpportunityData {
  opportunity: string;
  marketSize: number;
  easeOfEntry: number;
}

export interface StrategyVisualizations {
  revenueOpportunities: RevenueOpportunityData[];
  marketingChannels: MarketingChannelData[];
  kpiImportance: KPIImportanceData[];
  competitivePosition: CompetitivePositionData[];
  growthOpportunities: GrowthOpportunityData[];
  riskScores: RiskScoreData[];
  revenueForecast: RevenueForecastData[];
  customerSegments: CustomerSegmentData[];
  marketOpportunityMatrix: MarketOpportunityData[];
}
