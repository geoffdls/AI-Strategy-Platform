"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleDollarSign,
  Copy,
  Download,
  FileDown,
  Lightbulb,
  Search,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";

import { MessageResponse } from "@/components/ai-elements/message";
import { GenerateStrategyDeckButton } from "@/components/GenerateStrategyDeckButton";
import { CompetitivePositionChart } from "@/components/charts/CompetitivePositionChart";
import { CustomerSegmentChart } from "@/components/charts/CustomerSegmentChart";
import { GrowthOpportunityChart } from "@/components/charts/GrowthOpportunityChart";
import { KPIImportanceChart } from "@/components/charts/KPIImportanceChart";
import { MarketOpportunityMatrix } from "@/components/charts/MarketOpportunityMatrix";
import { MarketingChannelChart } from "@/components/charts/MarketingChannelChart";
import { RevenueForecastChart } from "@/components/charts/RevenueForecastChart";
import { RevenueOpportunityChart } from "@/components/charts/RevenueOpportunityChart";
import { RiskScoreDashboard } from "@/components/charts/RiskScoreDashboard";
import { StrategyScoreGauge } from "@/components/charts/StrategyScoreGauge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CompanyInput, StrategyAnalysis } from "@/lib/schemas";

interface StrategyDashboardProps {
  company: CompanyInput;
  analysis: StrategyAnalysis;
  mode: "live" | "local";
  deckLoading: boolean;
  onCopy: () => void;
  onDownloadReport: () => void;
  onDownloadDeck: () => void;
  onNewAnalysis: () => void;
}

function Narrative({ children, className = "" }: { children: string; className?: string }) {
  return <MessageResponse className={`text-sm leading-6 text-slate-600 ${className}`}>{children}</MessageResponse>;
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mb-7">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2f6289]">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{title}</h2>
      {text ? <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">{text}</p> : null}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
          <Check className="mt-1.5 h-3.5 w-3.5 shrink-0 text-[#1b7a70]" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function InsightCard({
  icon: Icon,
  label,
  title,
  tone,
}: {
  icon: typeof Sparkles;
  label: string;
  title: string;
  tone: "blue" | "red" | "gold";
}) {
  const colors = {
    blue: "bg-[#eaf1f6] text-[#2f6289]",
    red: "bg-[#f7ecec] text-[#a65457]",
    gold: "bg-[#f6f0e5] text-[#9a7132]",
  };
  return (
    <Card className="rounded-sm border-slate-200 shadow-none">
      <CardContent className="p-5">
        <div className={`flex h-9 w-9 items-center justify-center ${colors[tone]}`}><Icon className="h-4 w-4" /></div>
        <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</p>
        <p className="mt-2 text-sm font-semibold leading-6 text-slate-900">{title}</p>
      </CardContent>
    </Card>
  );
}

function SwotPanel({
  label,
  items,
  color,
}: {
  label: string;
  items: string[];
  color: string;
}) {
  return (
    <Card className="rounded-sm border-slate-200 shadow-none">
      <CardHeader className="border-b border-slate-100 pb-4">
        <CardTitle className={`text-xs font-semibold uppercase tracking-[0.16em] ${color}`}>{label}</CardTitle>
      </CardHeader>
      <CardContent className="p-6"><BulletList items={items} /></CardContent>
    </Card>
  );
}

function PriorityTable({ items }: { items: StrategyAnalysis["revenueStrategy"]["opportunities"] }) {
  return (
    <div className="overflow-x-auto border border-slate-200">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead>Opportunity</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Impact</TableHead>
            <TableHead>Effort</TableHead>
            <TableHead>Strategic rationale</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.name}>
              <TableCell className="font-semibold text-slate-900">{item.name}</TableCell>
              <TableCell className="font-mono text-sm">{item.score}</TableCell>
              <TableCell><Badge variant="outline" className="rounded-sm font-normal">{item.impact}</Badge></TableCell>
              <TableCell><Badge variant="outline" className="rounded-sm font-normal">{item.effort}</Badge></TableCell>
              <TableCell className="max-w-md text-sm leading-5 text-slate-500">{item.rationale}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

const dashboardTabs = [
  ["executive", "Executive Summary"],
  ["research", "Research & Priorities"],
  ["revenue", "Revenue Strategy"],
  ["marketing", "Marketing Strategy"],
  ["swot", "SWOT Analysis"],
  ["competitive", "Competitive Intelligence"],
  ["growth", "Growth Opportunities"],
  ["risk", "Risk Analysis"],
  ["kpi", "KPI Dashboard"],
  ["score", "Final Strategic Score"],
] as const;

export function StrategyDashboard({
  company,
  analysis,
  mode,
  deckLoading,
  onCopy,
  onDownloadReport,
  onDownloadDeck,
  onNewAnalysis,
}: StrategyDashboardProps) {
  const visualizations = analysis.visualizations;
  const competitors = analysis.corporateStrategy.competitors;

  return (
    <main className="min-h-screen bg-[#edf1f3]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-5 px-5 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 items-center justify-center bg-[#17324d] text-white"><BriefcaseBusiness className="h-5 w-5" /></div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight text-slate-950">{company.companyName}</h1>
                <Badge className={`rounded-sm ${mode === "live" ? "bg-[#e7f3ef] text-[#0f6d61]" : "bg-[#f5eee2] text-[#8a642c]"} hover:bg-inherit`}>
                  {mode === "live" ? "AI analysis" : "Company-specific local analysis"}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-slate-500">{company.industry} · {company.companyType} · {company.companyStage} · {company.geographicMarket}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="rounded-sm" onClick={onCopy}><Copy className="mr-2 h-4 w-4" /> Copy Full Report</Button>
            <Button variant="outline" className="rounded-sm" onClick={onDownloadReport}><FileDown className="mr-2 h-4 w-4" /> Download Report</Button>
            <GenerateStrategyDeckButton loading={deckLoading} onClick={onDownloadDeck} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-5 py-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="h-4 w-4 shrink-0 text-[#b88a42]" />
            <p className="text-sm text-slate-600"><span className="font-semibold text-slate-900">Executive thesis:</span> {analysis.executiveSummary.biggestOpportunity}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={onNewAnalysis} className="shrink-0 rounded-sm text-[#2f6289]">New analysis <ChevronRight className="ml-1 h-4 w-4" /></Button>
        </div>

        <Tabs defaultValue="executive" className="space-y-6">
          <TabsList className="h-auto w-full justify-start overflow-x-auto rounded-none border border-slate-200 bg-white p-1">
            {dashboardTabs.map(([value, label]) => (
              <TabsTrigger key={value} value={value} className="shrink-0 rounded-sm px-3.5 py-2.5 text-[11px] data-[state=active]:bg-[#17324d] data-[state=active]:text-white">
                {label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="executive" className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
              <Card className="rounded-sm border-slate-200 shadow-none">
                <CardContent className="p-6 lg:p-8">
                  <SectionHeading eyebrow="Executive summary" title="Strategic outlook and immediate management agenda" />
                  <Narrative className="text-base leading-7 text-slate-700">{analysis.executiveSummary.companyOverview}</Narrative>
                  <div className="mt-7 grid gap-4 md:grid-cols-3">
                    <InsightCard icon={Lightbulb} label="Biggest opportunity" title={analysis.executiveSummary.biggestOpportunity} tone="blue" />
                    <InsightCard icon={AlertTriangle} label="Primary weakness" title={analysis.executiveSummary.biggestWeakness} tone="red" />
                    <InsightCard icon={Target} label="Immediate move" title={analysis.executiveSummary.immediateRecommendation} tone="gold" />
                  </div>
                </CardContent>
              </Card>
              <StrategyScoreGauge score={analysis.finalStrategicScore} recommendation={analysis.recommendation} />
            </div>
            <div className="grid gap-6 xl:grid-cols-2">
              <RevenueForecastChart data={visualizations.revenueForecast} />
              <CustomerSegmentChart data={visualizations.customerSegments} />
            </div>
            <Card className="rounded-sm border-slate-200 shadow-none">
              <CardContent className="grid gap-6 p-6 lg:grid-cols-[220px_1fr] lg:p-8">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2f6289]">Score reasoning</p>
                  <p className="mt-3 font-mono text-4xl font-semibold text-slate-950">{analysis.strategicScore}<span className="text-lg text-slate-400">/100</span></p>
                </div>
                <Narrative className="text-base leading-7 text-slate-700">{analysis.scoreReasoning}</Narrative>
              </CardContent>
            </Card>
            <Card className="rounded-sm border-slate-200 shadow-none">
              <CardContent className="p-6 lg:p-8">
                <SectionHeading eyebrow="Management priorities" title={`Four moves specific to ${company.companyName}`} />
                <div className="grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2">
                  {analysis.executiveSummary.topPriorities.map((priority, index) => (
                    <div key={priority} className="bg-white p-5">
                      <p className="font-mono text-xs text-[#2f6289]">0{index + 1}</p>
                      <p className="mt-5 text-sm font-semibold leading-6">{priority}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="research" className="space-y-6">
            <Card className="rounded-sm border-slate-200 shadow-none">
              <CardContent className="p-6 lg:p-8">
                <SectionHeading eyebrow="External fact base" title="Market research and comparable-company context" text="Verified findings are used when live research is available; otherwise the platform labels comparable-industry assumptions." />
                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="border border-slate-200 bg-slate-50 p-5">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2f6289]"><Search className="h-4 w-4" /> Similar companies</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {analysis.researchSummary.similarCompanies.map((companyName) => <Badge key={companyName} variant="outline" className="rounded-sm bg-white">{companyName}</Badge>)}
                    </div>
                  </div>
                  {[
                    ["Competitor insights", analysis.researchSummary.competitorInsights],
                    ["Industry benchmarks", analysis.researchSummary.industryBenchmarks],
                    ["Market trends", analysis.researchSummary.marketTrends],
                  ].map(([title, content]) => (
                    <div key={title} className="border border-slate-200 bg-white p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2f6289]">{title}</p>
                      <Narrative className="mt-3">{content}</Narrative>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-5 xl:grid-cols-2">
              {analysis.managementPriorities.map((priority, index) => (
                <Card key={priority.title} className="rounded-sm border-slate-200 shadow-none">
                  <CardHeader className="border-b border-slate-100">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-[#2f6289]">0{index + 1}</p>
                        <CardTitle className="mt-3 text-lg leading-6">{priority.title}</CardTitle>
                      </div>
                      <div className="flex flex-wrap justify-end gap-2">
                        <Badge variant="outline" className="rounded-sm">{priority.timeline}</Badge>
                        <Badge variant="outline" className="rounded-sm">{priority.difficulty} difficulty</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-5 p-6">
                    <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Why it matters</p><Narrative className="mt-2">{priority.whyItMatters}</Narrative></div>
                    <div className="border-l-2 border-[#b88a42] bg-slate-50 p-4"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Supporting insight</p><Narrative className="mt-2">{priority.supportingInsight}</Narrative></div>
                    <div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Action steps</p><BulletList items={priority.actionSteps} /></div>
                    <div className="grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                      <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Expected impact</p><Narrative className="mt-2">{priority.expectedImpact}</Narrative></div>
                      <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a65457]">Risk if ignored</p><Narrative className="mt-2">{priority.riskIfIgnored}</Narrative></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-2">
              <RevenueOpportunityChart data={visualizations.revenueOpportunities} />
              <RevenueForecastChart data={visualizations.revenueForecast} />
            </div>
            <Card className="rounded-sm border-slate-200 bg-slate-50 shadow-none">
              <CardContent className="p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2f6289]">Forecast assumptions</p>
                <Narrative className="mt-2">{analysis.forecastAssumptions}</Narrative>
              </CardContent>
            </Card>
            <Card className="rounded-sm border-slate-200 shadow-none">
              <CardContent className="p-6 lg:p-8">
                <SectionHeading eyebrow="Revenue portfolio" title="Prioritized monetization initiatives" text="The AI recommendation set is ranked against impact, effort, and strategic fit." />
                <PriorityTable items={analysis.revenueStrategy.opportunities} />
              </CardContent>
            </Card>
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                ["Pricing recommendations", analysis.revenueStrategy.pricingRecommendations, CircleDollarSign],
                ["Recurring revenue", analysis.revenueStrategy.recurringRevenueOpportunities, ArrowUpRight],
                ["Upsell opportunities", analysis.revenueStrategy.upsellOpportunities, Target],
              ].map(([title, items, Icon]) => {
                const IconComponent = Icon as typeof Target;
                return (
                  <Card key={title as string} className="rounded-sm border-slate-200 shadow-none">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-base"><IconComponent className="h-4 w-4 text-[#2f6289]" />{title as string}</CardTitle></CardHeader>
                    <CardContent><BulletList items={items as string[]} /></CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="marketing" className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <MarketingChannelChart data={visualizations.marketingChannels} />
              <CustomerSegmentChart data={visualizations.customerSegments} />
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="rounded-sm border-slate-200 shadow-none">
                <CardHeader><CardTitle className="text-base">Positioning and differentiation</CardTitle></CardHeader>
                <CardContent className="space-y-5">
                  <Narrative>{analysis.marketingStrategy.positioningStrategy}</Narrative>
                  <div className="border-l-2 border-[#b88a42] bg-slate-50 p-4"><Narrative>{analysis.marketingStrategy.brandDifferentiation}</Narrative></div>
                </CardContent>
              </Card>
              <Card className="rounded-sm border-slate-200 shadow-none">
                <CardHeader><CardTitle className="text-base">Acquisition and retention system</CardTitle></CardHeader>
                <CardContent>
                  <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Customer acquisition</p>
                  <BulletList items={analysis.marketingStrategy.acquisitionStrategy} />
                  <p className="mb-4 mt-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Retention</p>
                  <BulletList items={analysis.marketingStrategy.retentionStrategy} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="swot" className="space-y-6">
            <Card className="rounded-sm border-slate-200 shadow-none">
              <CardContent className="p-6 lg:p-8">
                <SectionHeading eyebrow="Strategic diagnosis" title="SWOT analysis" text="Internal capabilities and external market forces translated into management implications." />
                <div className="grid gap-5 md:grid-cols-2">
                  <SwotPanel label="Strengths" items={analysis.swot.strengths} color="text-[#1b7a70]" />
                  <SwotPanel label="Weaknesses" items={analysis.swot.weaknesses} color="text-[#a65457]" />
                  <SwotPanel label="Opportunities" items={analysis.swot.opportunities} color="text-[#2f6289]" />
                  <SwotPanel label="Threats" items={analysis.swot.threats} color="text-[#9a7132]" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="competitive" className="space-y-6">
            <CompetitivePositionChart
              data={visualizations.competitivePosition}
              companyName={company.companyName}
              competitorAName={competitors[0]?.name}
              competitorBName={competitors[1]?.name}
            />
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <Card className="rounded-sm border-slate-200 shadow-none">
                <CardHeader><CardTitle className="text-base">Recommended market position</CardTitle></CardHeader>
                <CardContent>
                  <Narrative className="text-base leading-7 text-slate-700">{analysis.corporateStrategy.marketPositioning}</Narrative>
                  <p className="mb-4 mt-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Strategic threats</p>
                  <BulletList items={analysis.corporateStrategy.strategicThreats} />
                </CardContent>
              </Card>
              <Card className="rounded-sm border-slate-200 shadow-none">
                <CardHeader><CardTitle className="text-base">Competitor intelligence</CardTitle></CardHeader>
                <CardContent className="overflow-x-auto">
                  <Table>
                    <TableHeader><TableRow><TableHead>Competitor</TableHead><TableHead>Market strength</TableHead><TableHead>Differentiation</TableHead><TableHead>Strategic note</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {competitors.map((competitor) => (
                        <TableRow key={competitor.name}>
                          <TableCell className="font-semibold">{competitor.name}</TableCell>
                          <TableCell className="font-mono">{competitor.marketStrength}</TableCell>
                          <TableCell className="font-mono">{competitor.differentiation}</TableCell>
                          <TableCell className="text-sm text-slate-500">{competitor.strategicNote}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="growth" className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-2">
              <GrowthOpportunityChart data={visualizations.growthOpportunities} />
              <MarketOpportunityMatrix data={visualizations.marketOpportunityMatrix} />
            </div>
            <Card className="rounded-sm border-slate-200 shadow-none">
              <CardContent className="p-6 lg:p-8">
                <SectionHeading eyebrow="Ecosystem growth" title="Partnership opportunities" />
                <div className="overflow-x-auto border border-slate-200">
                  <Table>
                    <TableHeader className="bg-slate-50"><TableRow><TableHead>Partner type</TableHead><TableHead>Category</TableHead><TableHead>Rationale</TableHead><TableHead>Value created</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {analysis.partnershipOpportunities.map((item) => (
                        <TableRow key={item.partnerType}>
                          <TableCell className="font-semibold">{item.partnerType}</TableCell>
                          <TableCell><Badge variant="outline" className="rounded-sm">{item.category}</Badge></TableCell>
                          <TableCell className="text-sm text-slate-500">{item.rationale}</TableCell>
                          <TableCell className="text-sm text-slate-500">{item.valueCreated}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="risk" className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
              <RiskScoreDashboard data={visualizations.riskScores} />
              <Card className="rounded-sm border-slate-200 shadow-none">
                <CardContent className="p-6">
                  <SectionHeading eyebrow="Mitigation plan" title="Material risks and management response" />
                  <Accordion type="single" collapsible className="w-full">
                    {analysis.riskAnalysis.risks.map((risk, index) => (
                      <AccordionItem key={risk.risk} value={`risk-${index}`}>
                        <AccordionTrigger className="text-left hover:no-underline">
                          <span className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center bg-[#f7ecec] text-[#a65457]"><ShieldAlert className="h-4 w-4" /></span>
                            <span>
                              <span className="block text-sm font-semibold">{risk.risk}</span>
                              <span className="mt-1 block text-[10px] font-normal uppercase tracking-wider text-slate-400">{risk.category} · {risk.likelihood}% likelihood · {risk.impact}% impact</span>
                            </span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent><p className="pl-11 text-sm leading-6 text-slate-600">{risk.mitigation}</p></AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="kpi" className="space-y-6">
            <KPIImportanceChart data={visualizations.kpiImportance} />
            <Card className="rounded-sm border-slate-200 shadow-none">
              <CardContent className="p-6 lg:p-8">
                <SectionHeading eyebrow="Measurement framework" title="Executive KPI operating system" />
                <div className="overflow-x-auto border border-slate-200">
                  <Table>
                    <TableHeader className="bg-slate-50"><TableRow><TableHead>KPI</TableHead><TableHead className="min-w-44">Importance</TableHead><TableHead>Target</TableHead><TableHead>Cadence</TableHead><TableHead>Definition</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {analysis.kpis.map((kpi) => (
                        <TableRow key={kpi.name}>
                          <TableCell className="font-semibold">{kpi.name}</TableCell>
                          <TableCell><div className="flex items-center gap-3"><Progress value={kpi.importance} className="h-1.5" /><span className="font-mono text-xs">{kpi.importance}</span></div></TableCell>
                          <TableCell className="text-sm text-slate-600">{kpi.target}</TableCell>
                          <TableCell><Badge variant="outline" className="rounded-sm">{kpi.cadence}</Badge></TableCell>
                          <TableCell className="max-w-sm text-sm text-slate-500">{kpi.definition}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="score" className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-[440px_1fr]">
              <StrategyScoreGauge score={analysis.finalStrategicScore} recommendation={analysis.recommendation} />
              <Card className="rounded-sm border-slate-200 bg-[#17324d] text-white shadow-none">
                <CardContent className="p-7 lg:p-9">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Final strategic recommendation</p>
                  <h2 className="mt-4 text-4xl font-semibold">{analysis.recommendation}</h2>
                  <Narrative className="mt-5 text-sm leading-6 text-slate-300">{analysis.scoreReasoning}</Narrative>
                  <Narrative className="mt-6 text-base leading-7 text-slate-200">{analysis.recommendationRationale}</Narrative>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {analysis.expectedBusinessImpact.map((impact) => (
                      <div key={impact} className="flex gap-3 border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#70c1a1]" />{impact}
                      </div>
                    ))}
                  </div>
                  <Button onClick={onDownloadDeck} disabled={deckLoading} className="mt-7 rounded-sm bg-[#d0aa67] text-[#11263d] hover:bg-[#dfbc7c]">
                    <Download className="mr-2 h-4 w-4" /> Download PPTX
                  </Button>
                </CardContent>
              </Card>
            </div>
            <Card className="rounded-sm border-slate-200 shadow-none">
              <CardContent className="p-6 lg:p-8">
                <SectionHeading eyebrow="Implementation roadmap" title="30 / 60 / 90 day execution sequence" />
                <div className="grid gap-5 lg:grid-cols-3">
                  {[
                    ["First 30 days", analysis.actionPlan.first30Days, "01"],
                    ["Next 60 days", analysis.actionPlan.next60Days, "02"],
                    ["Next 90 days", analysis.actionPlan.next90Days, "03"],
                  ].map(([period, items, number]) => (
                    <div key={period as string} className="relative overflow-hidden border border-slate-200 bg-white p-6">
                      <span className="absolute right-4 top-3 font-mono text-5xl font-semibold text-slate-100">{number as string}</span>
                      <p className="relative text-xs font-semibold uppercase tracking-[0.14em] text-[#2f6289]">{period as string}</p>
                      <div className="relative mt-6"><BulletList items={items as string[]} /></div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
