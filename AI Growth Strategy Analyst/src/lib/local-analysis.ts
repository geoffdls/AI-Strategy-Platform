import { strategyAnalysisSchema, type BaseStrategyAnalysis, type CompanyInput } from "@/lib/schemas";
import { calibrateAnalysis, comparableResearchSummary } from "@/lib/strategy-calibration";

function hash(value: string) {
  return [...value].reduce((total, character) => (total * 31 + character.charCodeAt(0)) >>> 0, 2166136261);
}

function score(seed: number, offset: number, minimum = 55, range = 36) {
  return minimum + ((seed + offset * 17) % range);
}

function list(value: string) {
  return value
    .split(/,|;|\band\b/gi)
    .map((item) => item.trim())
    .filter(Boolean);
}

function short(value: string, fallback: string) {
  const first = value.split(/[.;]/)[0]?.trim();
  return first || fallback;
}

function revenueBaseline(value?: string) {
  if (!value || /pre[- ]?revenue|no revenue/i.test(value)) return 0;
  const numeric = Number(value.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(numeric) || numeric <= 0) return 0;
  return /\bmrr\b/i.test(value) || numeric >= 1000 ? numeric : numeric * 1000;
}

export function createCompanySpecificAnalysis(input: CompanyInput) {
  const fingerprint = JSON.stringify(input);
  const seed = hash(fingerprint);
  const name = input.companyName.trim();
  const customers = short(input.targetCustomers, "the stated target customers");
  const challenge = short(input.biggestChallenges, "the stated growth constraint");
  const goal = short(input.businessGoals, "profitable growth");
  const revenueModel = short(input.currentRevenueModel, "the current revenue model");
  const channels = list(input.currentMarketingChannels);
  const competitors = list(input.competitors);
  const isSaas = input.companyType === "SaaS" || /software|saas|subscription/i.test(`${input.industry} ${input.currentRevenueModel}`);
  const isCommerce = input.companyType === "E-commerce" || /commerce|retail|apparel|product sales/i.test(`${input.industry} ${input.currentRevenueModel}`);
  const isLocal = ["Local Business", "Small Business"].includes(input.companyType);
  const primaryChannel = channels[0] || "high-intent search";
  const secondaryChannel = channels[1] || "customer referrals";
  const competitorA = competitors[0] || "Category leader";
  const competitorB = competitors[1] || "Specialist alternative";
  const marketingChannels = [...new Set([
    ...channels,
    "Customer referrals",
    "Strategic partnerships",
    "High-intent search",
    "Industry content",
    "Targeted outbound",
  ])].slice(0, 5);

  const coreOffer = isSaas
    ? "outcome-based annual plan"
    : isCommerce
      ? "high-margin bundle and replenishment program"
      : isLocal
        ? "premium membership and service package"
        : "premium recurring solution";
  const expansionOffer = isSaas
    ? "usage and team expansion"
    : isCommerce
      ? "post-purchase cross-sell"
      : "customer lifecycle upsell";
  const offerArticle = /^[aeiou]/i.test(coreOffer) ? "an" : "a";
  const retentionMetric = isSaas ? "Net Revenue Retention" : isCommerce ? "Repeat Purchase Rate" : "Customer Retention Rate";

  const revenueOpportunities = [
    {
      name: `${coreOffer} for ${customers}`,
      score: score(seed, 1, 72, 24),
      impact: "Very High" as const,
      effort: "Medium" as const,
      rationale: `${name} can connect pricing to the outcome sought by ${customers} while reducing dependence on ${revenueModel.toLowerCase()}.`,
    },
    {
      name: `${expansionOffer} inside the existing customer base`,
      score: score(seed, 2, 68, 24),
      impact: "High" as const,
      effort: "Low" as const,
      rationale: `The fastest path to incremental revenue is to package a logical next purchase for customers already choosing ${name}.`,
    },
    {
      name: `Partner-led distribution in ${input.geographicMarket}`,
      score: score(seed, 3, 62, 27),
      impact: "High" as const,
      effort: "Medium" as const,
      rationale: `Trusted partners can lower acquisition friction and give ${name} concentrated access to its target market.`,
    },
    {
      name: `Premium advisory or implementation add-on`,
      score: score(seed, 4, 58, 27),
      impact: "Medium" as const,
      effort: "Medium" as const,
      rationale: `A higher-touch offer monetizes urgency around ${challenge.toLowerCase()} and creates direct customer-learning loops.`,
    },
  ];

  const growthOpportunities = [
    { ...revenueOpportunities[0], name: `Own the ${input.industry} use case for ${customers}` },
    { ...revenueOpportunities[2], name: `Build a partner channel in ${input.geographicMarket}` },
    { ...revenueOpportunities[1], name: `Improve lifecycle expansion and retention` },
    { ...revenueOpportunities[3], name: `Codify a differentiated premium offer` },
  ];

  const kpis = [
    { name: "Customer Acquisition Cost", importance: score(seed, 10, 78, 20), target: "Improve 15–20% in 90 days", cadence: "Weekly", definition: `Blended acquisition spend divided by new ${name} customers.` },
    { name: "Customer Lifetime Value", importance: score(seed, 11, 76, 21), target: "LTV:CAC above 3.0x", cadence: "Monthly", definition: "Contribution margin generated over the expected customer lifetime." },
    { name: retentionMetric, importance: score(seed, 12, 80, 18), target: isSaas ? "Above 105%" : "Improve 10 percentage points", cadence: "Monthly", definition: `Measures whether ${name} retains and expands customer value.` },
    { name: "Lead-to-Customer Conversion", importance: score(seed, 13, 70, 25), target: "Improve 20% from baseline", cadence: "Weekly", definition: "Qualified opportunities that become paying customers." },
    { name: "Contribution Margin", importance: score(seed, 14, 74, 23), target: "Increase 5 percentage points", cadence: "Monthly", definition: "Revenue less variable delivery and acquisition costs." },
    { name: "Payback Period", importance: score(seed, 15, 68, 27), target: isSaas ? "Under 12 months" : "Under 90 days", cadence: "Monthly", definition: "Time required to recover customer acquisition investment." },
  ];

  const risks = [
    { risk: `The current offer remains too broad for ${customers}`, category: "Business" as const, likelihood: score(seed, 20, 42, 42), impact: score(seed, 21, 58, 35), mitigation: "Interview high-value customers and narrow the promise around one measurable outcome." },
    { risk: `Channel concentration in ${primaryChannel}`, category: "Market" as const, likelihood: score(seed, 22, 40, 45), impact: score(seed, 23, 52, 40), mitigation: `Build an owned audience and validate ${secondaryChannel} as a second repeatable acquisition source.` },
    { risk: challenge, category: "Operational" as const, likelihood: score(seed, 24, 48, 40), impact: score(seed, 25, 55, 39), mitigation: "Assign an accountable owner, baseline the constraint, and review one leading indicator weekly." },
    { risk: "Growth investment outpaces contribution margin", category: "Financial" as const, likelihood: score(seed, 26, 35, 45), impact: score(seed, 27, 60, 34), mitigation: "Gate spending by segment-level payback and contribution margin thresholds." },
    { risk: `${competitorA} or ${competitorB} closes the differentiation gap`, category: "Competitive" as const, likelihood: score(seed, 28, 38, 45), impact: score(seed, 29, 52, 42), mitigation: `Build proof around ${name}'s strongest customer outcome and reinforce switching costs through workflow integration or community.` },
  ];

  const baseline = revenueBaseline(input.currentMonthlyRevenue);
  const monthlyGrowth = 1.025 + (seed % 16) / 1000;
  const forecast = Array.from({ length: 6 }, (_, index) => ({
    month: `Month ${index + 1}`,
    revenue: Math.round(baseline * Math.pow(monthlyGrowth, index)),
  }));

  const analysis: BaseStrategyAnalysis = {
    executiveSummary: {
      companyOverview: `${name} is a ${input.companyType.toLowerCase()} in ${input.industry}, serving ${customers} in ${input.geographicMarket}. It currently monetizes through ${revenueModel.toLowerCase()} and acquires demand through ${channels.join(", ") || "its current channel mix"}.`,
      biggestOpportunity: `${name}'s strongest near-term opportunity is to launch ${offerArticle} ${coreOffer}, then scale it through ${primaryChannel} and a partner channel with clear unit-economics gates.`,
      biggestWeakness: `${name}'s primary constraint is ${challenge.toLowerCase()}; this weakens the path from demand generation to durable revenue.`,
      immediateRecommendation: `Run a 30-day ${name} growth sprint: validate the highest-value segment, package the ${coreOffer}, and install weekly funnel and retention reviews.`,
      topPriorities: [
        `Validate the urgent buying trigger for ${customers}`,
        `Package and price the ${coreOffer}`,
        `Measure conversion and payback by ${primaryChannel}`,
        `Remove the operating constraint: ${challenge}`,
      ],
    },
    businessModelAnalysis: {
      currentModel: `${name} makes money through ${revenueModel.toLowerCase()}. The model is evaluated against the goal to ${goal.toLowerCase()} and the needs of ${customers}.`,
      weaknesses: [
        `The stated challenge—${challenge}—can suppress conversion, retention, or delivery capacity.`,
        `The current channel mix (${channels.join(", ") || "not fully specified"}) lacks explicit segment-level economics.`,
        `The offer does not yet show a clearly defined expansion path beyond ${revenueModel.toLowerCase()}.`,
      ],
      improvements: [
        `Create a good/better/best architecture anchored by the ${coreOffer}.`,
        `Define a customer expansion trigger for ${expansionOffer}.`,
        `Review revenue, margin, conversion, and retention by segment every month.`,
      ],
    },
    revenueStrategy: {
      opportunities: revenueOpportunities,
      newRevenueStreams: [`${coreOffer}`, `${expansionOffer}`, "Partner-referred revenue share", "Premium implementation or advisory services"],
      pricingRecommendations: [
        `Price ${name}'s core offer against customer value rather than internal effort.`,
        "Use three tiers with a clear value fence and a 15–20% annual prepayment incentive.",
        `Test one premium package with ${customers} before changing the full price book.`,
      ],
      monetizationIdeas: [`Bundle the highest-adoption features or services into the ${coreOffer}.`, "Monetize priority access, reporting, customization, or implementation.", "Create a partner package with trackable referrals and shared economics."],
      upsellOpportunities: [`Trigger ${expansionOffer} after a measurable success milestone.`, "Offer premium onboarding and quarterly optimization reviews.", "Bundle complementary products or services around the primary job-to-be-done."],
      recurringRevenueOpportunities: [`Convert repeat demand into the ${coreOffer}.`, "Use annual commitments with milestone-based value reviews.", "Add a continuity benefit that improves with tenure or usage."],
    },
    marketingStrategy: {
      channels: marketingChannels.map((channel, index) => ({
        name: channel,
        effectiveness: score(seed, 31 + index, 55, 40),
        costEfficiency: score(seed, 41 + index, 50, 44),
        recommendation: `${name} should test ${channel} against qualified pipeline, payback, and retention—not surface-level engagement.`,
      })),
      acquisitionStrategy: [
        `Build a segment-specific campaign for ${customers} around the cost of ${challenge.toLowerCase()}.`,
        `Use ${primaryChannel} for demand capture and ${secondaryChannel} for trust-building and proof.`,
        `Retarget high-intent visitors with a concrete ${name} customer outcome and low-friction next step.`,
      ],
      contentStrategy: [`Publish proof-led content showing how ${name} solves ${challenge.toLowerCase()}.`, `Create comparison content against ${competitorA} and the status quo without unsupported claims.`, "Turn customer questions into a recurring executive insight series."],
      positioningStrategy: `Position ${name} as the focused ${input.industry} choice for ${customers} who need to overcome ${challenge.toLowerCase()}, emphasizing a measurable outcome rather than a broad feature set.`,
      messagingStrategy: `${name} helps ${customers} achieve ${goal.toLowerCase()} without the friction of ${challenge.toLowerCase()}.`,
      retentionStrategy: ["Define a first-value milestone and proactively intervene before it is missed.", "Segment lifecycle messages by customer behavior and value potential.", "Run quarterly outcome reviews for the highest-value accounts."],
      brandDifferentiation: `${name} should differentiate through specialized understanding of ${customers}, proof of outcomes in ${input.geographicMarket}, and a simpler path to value than ${competitorA}.`,
    },
    corporateStrategy: {
      competitors: [competitorA, competitorB, competitors[2] || "Do-it-yourself alternative"].map((competitor, index) => ({
        name: competitor,
        marketStrength: score(seed, 51 + index, 52, 43),
        differentiation: score(seed, 61 + index, 45, 48),
        strategicNote: `${name} should compete with ${competitor} on focus, speed to value, and evidence for ${customers}, not on feature breadth alone.`,
      })),
      marketPositioning: `${name} can occupy a focused position between broad category vendors and fragmented alternatives by owning the specific outcome sought by ${customers}.`,
      growthOpportunities,
      expansionOpportunities: [`Deepen penetration among ${customers} in ${input.geographicMarket}.`, `Extend the ${coreOffer} to an adjacent customer segment after unit economics are proven.`, "Expand through partners before adding fixed-cost infrastructure."],
      marketEntryOpportunities: [`Enter adjacent niches where ${challenge.toLowerCase()} is equally urgent.`, `Use a design-partner cohort to validate a second segment.`, `Test one concentrated submarket within ${input.geographicMarket} before broad expansion.`],
      strategicThreats: [`Pricing pressure from ${competitorA}.`, `Customer inertia in favor of ${competitorB} or internal alternatives.`, `Execution risk if ${challenge.toLowerCase()} is not resolved before scaling demand.`],
      recommendations: [`Concentrate ${name}'s strategy around one segment, one outcome, and one economic model for the next 90 days.`, "Treat adjacent expansion as an earned option after retention and payback targets are met.", `Build proprietary customer insight around ${customers} as a defensibility asset.`],
    },
    swot: {
      strengths: [`Clear participation in ${input.industry}.`, `Existing access to ${customers} through ${channels.join(", ") || "current relationships"}.`, `A defined ambition to ${goal.toLowerCase()}.`],
      weaknesses: [challenge, "Limited evidence of segment-level unit economics.", "No explicit, repeatable expansion path is documented."],
      opportunities: [`Launch the ${coreOffer}.`, `Improve yield from ${primaryChannel}.`, `Build partner distribution in ${input.geographicMarket}.`],
      threats: [`Competitive pressure from ${competitorA} and ${competitorB}.`, "Rising acquisition costs or declining channel reach.", "Scaling demand before the operating constraint is fixed."],
    },
    operationsImprovement: {
      workflowImprovements: ["Map the lead-to-value workflow and assign one owner to every handoff.", `Create a weekly ${name} revenue review covering demand, conversion, retention, and margin.`, "Use standard qualification and next-step criteria across customer-facing teams."],
      automationOpportunities: [`Automate lead capture, enrichment, and follow-up from ${primaryChannel}.`, "Trigger lifecycle outreach from customer behavior and risk signals.", "Generate weekly exception reports for stalled opportunities and at-risk customers."],
      processImprovements: ["Define service-level agreements for lead response and customer onboarding.", "Standardize the first-value journey and measure completion.", "Run monthly win/loss and churn reviews."],
      bottlenecks: [challenge, "Fragmented customer data across acquisition and delivery.", "Decisions made without a shared KPI baseline."],
      efficiencyImprovements: ["Prioritize work by contribution margin and strategic value.", "Reduce manual reporting through a single operating dashboard.", "Eliminate low-yield channel activity after a defined test window."],
      aiImplementationOpportunities: [`Use AI to summarize ${name} customer calls and identify objections, buying triggers, and churn signals.`, `Deploy an AI-assisted follow-up workflow tailored to leads from ${primaryChannel}.`, "Use retrieval-grounded internal copilots for sales enablement and operating procedures.", "Apply AI classification to route customer requests and surface high-value expansion opportunities."],
    },
    customerSegments: [
      { name: `Core: ${customers}`, valuePotential: "Very High", needs: `A credible solution to ${challenge.toLowerCase()}.`, strategy: `Lead with the ${coreOffer} and proof of time-to-value.` },
      { name: "High-intent switchers", valuePotential: "High", needs: `A compelling reason to move from ${competitorA} or the status quo.`, strategy: "Use comparison proof, migration support, and a defined first-value milestone." },
      { name: "Expansion-ready customers", valuePotential: "High", needs: "More value after initial success.", strategy: `Trigger ${expansionOffer} based on usage or outcome milestones.` },
      { name: "Emerging adjacent segment", valuePotential: "Medium", needs: "A tailored use case and lower-risk entry offer.", strategy: "Validate through a small design-partner cohort before broad investment." },
    ],
    partnershipOpportunities: [
      { partnerType: `Trusted advisors serving ${customers}`, category: "Strategic", rationale: "They already influence the buying decision.", valueCreated: "Lower acquisition cost and higher-trust introductions." },
      { partnerType: `Complementary ${input.industry} platforms`, category: "Channel", rationale: "Shared customers create a natural referral path.", valueCreated: "Qualified pipeline and a more complete customer solution." },
      { partnerType: `Industry events in ${input.geographicMarket}`, category: "Sponsorship", rationale: "Concentrated access to the target segment.", valueCreated: "Category credibility and measurable account engagement." },
      { partnerType: "Specialist service providers", category: "Distribution", rationale: "They can embed the offer inside an existing workflow.", valueCreated: "Incremental reach without equivalent fixed acquisition cost." },
      { partnerType: "Credible customer or expert collaborators", category: "Brand Collaboration", rationale: "Third-party proof reduces perceived risk.", valueCreated: "Stronger differentiation and reusable proof assets." },
    ],
    kpis,
    actionPlan: {
      first30Days: [`Interview 8–12 high-value ${name} customers and lost prospects.`, `Baseline CAC, conversion, contribution margin, and ${retentionMetric}.`, `Design and price the ${coreOffer}.`, `Create a single weekly operating dashboard and assign KPI owners.`],
      next60Days: [`Pilot the ${coreOffer} with a tightly defined ${customers} cohort.`, `Run controlled tests in ${primaryChannel} and ${secondaryChannel}.`, "Automate lead follow-up and first-value lifecycle triggers.", `Launch two partner pilots in ${input.geographicMarket}.`],
      next90Days: ["Scale only the segment/channel combinations that meet payback thresholds.", `Formalize the ${expansionOffer} playbook.`, `Resolve or materially reduce: ${challenge}.`, "Decide whether to invest, refine, or stop each growth experiment using measured economics."],
    },
    riskAnalysis: { risks },
    visualizations: {
      revenueOpportunities: revenueOpportunities.map((item) => ({ revenueStream: item.name, score: item.score })),
      marketingChannels: marketingChannels.map((channel, index) => ({ channel, roiScore: score(seed, 71 + index, 52, 43) })),
      kpiImportance: kpis.slice(0, 5).map((item) => ({ kpi: item.name, importance: item.importance })),
      competitivePosition: ["Brand Strength", "Pricing", "Product Quality", "Distribution", "Customer Loyalty", "Market Awareness"].map((category, index) => ({
        category,
        company: score(seed, 81 + index, 48, 45),
        competitorA: score(hash(competitorA), 91 + index, 48, 45),
        competitorB: score(hash(competitorB), 101 + index, 48, 45),
      })),
      growthOpportunities: growthOpportunities.map((item) => ({ opportunity: item.name, score: item.score })),
      riskScores: ["Business", "Market", "Operational", "Financial", "Competitive"].map((category) => ({
        riskCategory: category,
        score: Math.round(risks.filter((risk) => risk.category === category).reduce((total, risk) => total + (risk.likelihood + risk.impact) / 2, 0) || score(seed, hash(category), 40, 45)),
      })),
      revenueForecast: forecast,
      customerSegments: [
        { segment: "Core customers", percentage: 42 },
        { segment: "High-intent switchers", percentage: 26 },
        { segment: "Expansion-ready", percentage: 20 },
        { segment: "Adjacent segment", percentage: 12 },
      ],
      marketOpportunityMatrix: growthOpportunities.map((item, index) => ({ opportunity: item.name, marketSize: score(seed, 111 + index, 52, 43), easeOfEntry: score(seed, 121 + index, 45, 49) })),
    },
    finalStrategicScore: score(seed, 130, 62, 29),
    recommendation: score(seed, 130, 62, 29) >= 78 ? "Invest" : score(seed, 130, 62, 29) >= 64 ? "Improve" : "Pivot",
    recommendationRationale: `${name} should ${score(seed, 130, 62, 29) >= 78 ? "invest behind" : score(seed, 130, 62, 29) >= 64 ? "improve before aggressively scaling" : "pivot toward"} the ${coreOffer}. The decision should be gated by conversion, contribution margin, and ${retentionMetric.toLowerCase()} evidence from the next 90 days.`,
    expectedBusinessImpact: [`A clearer value proposition for ${customers}.`, `Higher revenue quality through ${coreOffer} and ${expansionOffer}.`, `Lower wasted acquisition spend through channel-level payback controls.`, `Faster execution against ${goal.toLowerCase()}.`],
  };

  return strategyAnalysisSchema.parse(calibrateAnalysis(input, analysis, comparableResearchSummary(input)));
}
