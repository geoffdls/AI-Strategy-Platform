"use client";

import { BarChart3, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { CompanyForm } from "@/components/company-form";
import { Landing } from "@/components/landing";
import { LoadingAnalysis } from "@/components/loading-analysis";
import { StrategyDashboard } from "@/components/strategy-dashboard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { CompanyInput, StrategyAnalysis } from "@/lib/schemas";

function scrollToForm() {
  window.setTimeout(() => {
    document.getElementById("analysis-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 50);
}

function reportText(company: CompanyInput, analysis: StrategyAnalysis) {
  const section = (title: string, body: string | string[]) =>
    `\n## ${title}\n${Array.isArray(body) ? body.map((item) => `- ${item}`).join("\n") : body}\n`;

  return `# ${company.companyName} — Executive Strategy Analysis

Industry: ${company.industry}
Stage: ${company.companyStage}
Market: ${company.geographicMarket}
Recommendation: ${analysis.recommendation}
Strategic score: ${analysis.finalStrategicScore}/100

${section("Score Reasoning", analysis.scoreReasoning)}
${section("Similar Companies", analysis.researchSummary.similarCompanies)}
${section("Competitor Research", analysis.researchSummary.competitorInsights)}
${section("Industry Benchmarks", analysis.researchSummary.industryBenchmarks)}
${section("Market Trends", analysis.researchSummary.marketTrends)}
${section("Forecast Assumptions", analysis.forecastAssumptions)}
${section("Management Priorities", analysis.managementPriorities.map((item) => `${item.title} (${item.timeline}, ${item.difficulty}): ${item.whyItMatters} Actions: ${item.actionSteps.join("; ")} Risk if ignored: ${item.riskIfIgnored}`))}
${section("Executive Summary", analysis.executiveSummary.companyOverview)}
${section("Biggest Opportunity", analysis.executiveSummary.biggestOpportunity)}
${section("Biggest Weakness", analysis.executiveSummary.biggestWeakness)}
${section("Immediate Recommendation", analysis.executiveSummary.immediateRecommendation)}
${section("Top Priorities", analysis.executiveSummary.topPriorities)}
${section("Business Model", analysis.businessModelAnalysis.currentModel)}
${section("Business Model Improvements", analysis.businessModelAnalysis.improvements)}
${section("Revenue Opportunities", analysis.revenueStrategy.opportunities.map((item) => `${item.name} (${item.score}/100): ${item.rationale}`))}
${section("Pricing Recommendations", analysis.revenueStrategy.pricingRecommendations)}
${section("New Revenue Streams", analysis.revenueStrategy.newRevenueStreams)}
${section("Marketing Acquisition Strategy", analysis.marketingStrategy.acquisitionStrategy)}
${section("Positioning Strategy", analysis.marketingStrategy.positioningStrategy)}
${section("Messaging Strategy", analysis.marketingStrategy.messagingStrategy)}
${section("Corporate Strategy", analysis.corporateStrategy.recommendations)}
${section("Strengths", analysis.swot.strengths)}
${section("Weaknesses", analysis.swot.weaknesses)}
${section("Opportunities", analysis.swot.opportunities)}
${section("Threats", analysis.swot.threats)}
${section("Operations Improvements", analysis.operationsImprovement.workflowImprovements)}
${section("Automation Opportunities", analysis.operationsImprovement.automationOpportunities)}
${section("AI Implementation Opportunities", analysis.operationsImprovement.aiImplementationOpportunities)}
${section("Partnership Opportunities", analysis.partnershipOpportunities.map((item) => `${item.partnerType}: ${item.valueCreated}`))}
${section("KPI Framework", analysis.kpis.map((item) => `${item.name} — target ${item.target}; ${item.cadence}`))}
${section("First 30 Days", analysis.actionPlan.first30Days)}
${section("Next 60 Days", analysis.actionPlan.next60Days)}
${section("Next 90 Days", analysis.actionPlan.next90Days)}
${section("Risk Mitigation", analysis.riskAnalysis.risks.map((item) => `${item.risk}: ${item.mitigation}`))}
${section("Final Recommendation", analysis.recommendationRationale)}
${section("Expected Business Impact", analysis.expectedBusinessImpact)}
`;
}

const slidePreview = [
  "Title — AI Growth Strategy Analysis",
  "Executive Summary — Recommendation, score, and top priorities",
  "Business Model Overview — Model, target customers, and core challenge",
  "Revenue Strategy — Opportunities, pricing, and monetization",
  "Marketing Strategy — Channels, positioning, messaging, and acquisition",
  "Competitive Landscape — Competitors, advantages, and threats",
  "SWOT Analysis — Strengths, weaknesses, opportunities, and threats",
  "Operations Improvement — Workflow, automation, and process improvement",
  "Partnership Opportunities — Partner types and value creation",
  "KPI Dashboard — Priority, targets, and management relevance",
  "30 / 60 / 90 Day Plan — Sequenced implementation roadmap",
  "Risk Analysis — Severity and mitigation",
  "Final Recommendation — Decision, impact, and next steps",
];

export function StrategyPlatform() {
  const [initialValues, setInitialValues] = useState<CompanyInput | null>(null);
  const [company, setCompany] = useState<CompanyInput | null>(null);
  const [analysis, setAnalysis] = useState<StrategyAnalysis | null>(null);
  const [mode, setMode] = useState<"live" | "local">("local");
  const [analysisId, setAnalysisId] = useState("");
  const [loading, setLoading] = useState(false);
  const [deckLoading, setDeckLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const activeRequest = useRef<{ id: string; controller: AbortController } | null>(null);

  useEffect(() => () => activeRequest.current?.controller.abort(), []);

  async function runAnalysis(input: CompanyInput) {
    activeRequest.current?.controller.abort();
    const request = { id: crypto.randomUUID(), controller: new AbortController() };
    activeRequest.current = request;
    setAnalysis(null);
    setCompany(null);
    setAnalysisId("");
    setLoading(true);
    try {
      const response = await fetch("/api/analyze-company", {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          "X-Analysis-Request-Id": request.id,
        },
        body: JSON.stringify(input),
        signal: request.controller.signal,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Analysis failed");
      if (activeRequest.current?.id !== request.id) return;
      if (result.companyName !== input.companyName) {
        throw new Error("The analysis response did not match the selected company.");
      }
      setCompany(input);
      setAnalysis(result.analysis);
      setMode(result.mode);
      setAnalysisId(result.analysisId);
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast.success(result.mode === "live" ? `AI analysis complete for ${input.companyName}` : `Company-specific local analysis complete for ${input.companyName}`);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast.error(error instanceof Error ? error.message : "Unable to generate analysis");
    } finally {
      if (activeRequest.current?.id === request.id) {
        activeRequest.current = null;
        setLoading(false);
      }
    }
  }

  function useExample(input: CompanyInput) {
    setInitialValues(input);
    scrollToForm();
    toast.info(`${input.companyName} sample loaded`);
  }

  async function copyReport() {
    if (!company || !analysis) return;
    await navigator.clipboard.writeText(reportText(company, analysis));
    toast.success("Full strategy report copied");
  }

  function downloadReport() {
    if (!company || !analysis) return;
    const blob = new Blob([reportText(company, analysis)], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${company.companyName.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-strategy-report.md`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Strategy report downloaded");
  }

  async function downloadDeck() {
    if (!company || !analysis) return;
    setDeckLoading(true);
    try {
      const response = await fetch("/api/generate-deck", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company, analysis }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || "PPTX generation failed");
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${company.companyName.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-executive-strategy-deck.pptx`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success("Executive strategy deck downloaded");
    } catch (error) {
      setPreviewOpen(true);
      toast.error(error instanceof Error ? error.message : "PPTX could not be generated. Opening slide preview.");
    } finally {
      setDeckLoading(false);
    }
  }

  if (analysis && company) {
    return (
      <>
        <StrategyDashboard
          key={analysisId}
          company={company}
          analysis={analysis}
          mode={mode}
          deckLoading={deckLoading}
          onCopy={copyReport}
          onDownloadReport={downloadReport}
          onDownloadDeck={downloadDeck}
          onNewAnalysis={() => {
            setAnalysis(null);
            setCompany(null);
            setAnalysisId("");
            window.setTimeout(scrollToForm, 100);
          }}
        />
        <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
          <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto rounded-sm">
            <DialogHeader>
              <DialogTitle>Executive strategy deck preview</DialogTitle>
              <DialogDescription>The deck includes the following 13-slide consulting narrative.</DialogDescription>
            </DialogHeader>
            <div className="mt-3 grid gap-3">
              {slidePreview.map((slide, index) => (
                <div key={slide} className="flex gap-4 border border-slate-200 bg-slate-50 p-4">
                  <span className="font-mono text-xs text-[#1f5a85]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm font-medium text-slate-700">{slide}</span>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40 border-b border-white/10 text-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 text-left">
            <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-white/5"><BarChart3 className="h-4 w-4 text-[#d0aa67]" /></span>
            <span>
              <span className="block text-sm font-semibold tracking-tight">AI Growth Strategy Analyst</span>
              <span className="block text-[9px] uppercase tracking-[0.16em] text-slate-400">Executive intelligence platform</span>
            </span>
          </button>
          <nav className="hidden items-center gap-8 text-xs text-slate-300 md:flex">
            <button onClick={() => document.getElementById("sample-analysis")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-white">Sample analyses</button>
            <button onClick={scrollToForm} className="hover:text-white">New analysis</button>
            <Button onClick={scrollToForm} size="sm" className="rounded-sm bg-white text-[#11263d] hover:bg-slate-100">Start Analysis <ChevronRight className="ml-1 h-3.5 w-3.5" /></Button>
          </nav>
          <button className="md:hidden" onClick={() => setMobileMenu((value) => !value)} aria-label="Toggle navigation">
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
        {mobileMenu ? (
          <div className="border-t border-white/10 bg-[#0f2235] px-6 py-5 md:hidden">
            <button onClick={() => { setMobileMenu(false); scrollToForm(); }} className="w-full py-3 text-left text-sm">Start analysis</button>
            <button onClick={() => { setMobileMenu(false); document.getElementById("sample-analysis")?.scrollIntoView({ behavior: "smooth" }); }} className="w-full py-3 text-left text-sm">Sample analyses</button>
          </div>
        ) : null}
      </header>
      <Landing onStart={scrollToForm} onExample={useExample} />
      <CompanyForm initialValues={initialValues} loading={loading} onSubmit={runAnalysis} />
      <footer className="border-t border-slate-800 bg-[#0c1b2a] px-6 py-8 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AI Growth Strategy Analyst</p>
          <p>Executive strategy intelligence · No permanent user data storage</p>
        </div>
      </footer>
      {loading ? <LoadingAnalysis /> : null}
    </>
  );
}
