"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Building2, LoaderCircle, ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { companyInputSchema, companyStages, companyTypes, type CompanyInput } from "@/lib/schemas";

const defaults: CompanyInput = {
  companyName: "",
  industry: "",
  companyType: "Startup",
  companyStage: "Startup",
  companyDescription: "",
  targetCustomers: "",
  currentRevenueModel: "",
  currentMarketingChannels: "",
  businessGoals: "",
  biggestChallenges: "",
  competitors: "",
  geographicMarket: "",
  currentMonthlyRevenue: "",
  websiteUrl: "",
  additionalNotes: "",
};

function Field({
  label,
  error,
  required = true,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-600">
        {label}{required ? <span className="text-[#a63d40]"> *</span> : null}
      </Label>
      {children}
      {error ? <p className="text-xs text-[#a63d40]">{error}</p> : null}
    </div>
  );
}

export function CompanyForm({
  initialValues,
  loading,
  onSubmit,
}: {
  initialValues?: CompanyInput | null;
  loading: boolean;
  onSubmit: (input: CompanyInput) => Promise<void>;
}) {
  const form = useForm<CompanyInput>({
    resolver: zodResolver(companyInputSchema),
    defaultValues: defaults,
  });

  useEffect(() => {
    if (initialValues) form.reset(initialValues);
  }, [form, initialValues]);

  const inputClass = "h-11 rounded-sm border-slate-300 bg-white shadow-none focus-visible:border-[#1f5a85] focus-visible:ring-[#1f5a85]/15";
  const areaClass = "min-h-28 rounded-sm border-slate-300 bg-white shadow-none focus-visible:border-[#1f5a85] focus-visible:ring-[#1f5a85]/15";

  return (
    <section id="analysis-form" className="bg-[#eef2f4] px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-5 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1f5a85]">Company intelligence intake</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Build the strategic fact base</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-600">The more concrete the inputs, the more specific and decision-useful the analysis will be.</p>
          </div>
          <div className="flex items-start gap-3 border-l-2 border-[#0f766e] bg-white p-4 text-sm text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
            Inputs are processed for this analysis only and are not permanently stored.
          </div>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card className="rounded-sm border-slate-200 shadow-xl shadow-slate-900/[0.04]">
            <CardHeader className="border-b border-slate-200 px-6 py-5 sm:px-8">
              <CardTitle className="flex items-center gap-3 text-lg">
                <span className="flex h-9 w-9 items-center justify-center bg-[#11263d] text-white"><Building2 className="h-4 w-4" /></span>
                Company profile
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-x-7 gap-y-6 p-6 sm:grid-cols-2 sm:p-8">
              <Field label="Company Name" error={form.formState.errors.companyName?.message}>
                <Input className={inputClass} placeholder="Acme Corporation" {...form.register("companyName")} />
              </Field>
              <Field label="Industry" error={form.formState.errors.industry?.message}>
                <Input className={inputClass} placeholder="B2B software, fitness, retail..." {...form.register("industry")} />
              </Field>
              <Field label="Company Type" error={form.formState.errors.companyType?.message}>
                <Controller
                  control={form.control}
                  name="companyType"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className={inputClass}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {companyTypes.map((type) => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
              <Field label="Company Stage" error={form.formState.errors.companyStage?.message}>
                <Controller
                  control={form.control}
                  name="companyStage"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className={inputClass}><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {companyStages.map((stage) => <SelectItem key={stage} value={stage}>{stage}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
              <Field label="Geographic Market" error={form.formState.errors.geographicMarket?.message}>
                <Input className={inputClass} placeholder="United States, London, local..." {...form.register("geographicMarket")} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Company Description" error={form.formState.errors.companyDescription?.message}>
                  <Textarea className={areaClass} placeholder="What does the company offer, how mature is it, and what makes it distinct?" {...form.register("companyDescription")} />
                </Field>
              </div>
              <Field label="Target Customers" error={form.formState.errors.targetCustomers?.message}>
                <Textarea className={areaClass} placeholder="Who buys, who uses, and what problem are they solving?" {...form.register("targetCustomers")} />
              </Field>
              <Field label="Current Revenue Model" error={form.formState.errors.currentRevenueModel?.message}>
                <Textarea className={areaClass} placeholder="Subscriptions, services, product sales, advertising..." {...form.register("currentRevenueModel")} />
              </Field>
              <Field label="Current Marketing Channels" error={form.formState.errors.currentMarketingChannels?.message}>
                <Textarea className={areaClass} placeholder="SEO, paid media, referrals, outbound, retail..." {...form.register("currentMarketingChannels")} />
              </Field>
              <Field label="Business Goals" error={form.formState.errors.businessGoals?.message}>
                <Textarea className={areaClass} placeholder="Quantified goals and strategic outcomes for the next 12–24 months." {...form.register("businessGoals")} />
              </Field>
              <Field label="Biggest Challenges" error={form.formState.errors.biggestChallenges?.message}>
                <Textarea className={areaClass} placeholder="Commercial, operational, financial, or competitive constraints." {...form.register("biggestChallenges")} />
              </Field>
              <Field label="Competitors" error={form.formState.errors.competitors?.message}>
                <Textarea className={areaClass} placeholder="Direct competitors, substitutes, and the status quo." {...form.register("competitors")} />
              </Field>
              <Field label="Current Monthly Revenue" required={false} error={form.formState.errors.currentMonthlyRevenue?.message}>
                <Input className={inputClass} placeholder="$50,000 or pre-revenue" {...form.register("currentMonthlyRevenue")} />
              </Field>
              <Field label="Website URL" required={false} error={form.formState.errors.websiteUrl?.message}>
                <Input className={inputClass} placeholder="https://company.com" {...form.register("websiteUrl")} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Additional Notes" required={false} error={form.formState.errors.additionalNotes?.message}>
                  <Textarea className={areaClass} placeholder="Team size, margins, traction, constraints, investor context, or anything else the analysis should consider." {...form.register("additionalNotes")} />
                </Field>
              </div>
            </CardContent>
            <div className="flex flex-col gap-4 border-t border-slate-200 bg-slate-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="text-xs text-slate-500">Typical analysis time: 20–60 seconds with an API key; instant with the company-specific local engine.</p>
              <Button type="submit" disabled={loading} className="h-11 rounded-sm bg-[#11263d] px-6 text-white hover:bg-[#1b3a56]">
                {loading ? <><LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> Building strategy...</> : <>Generate Strategy Analysis <ArrowRight className="ml-2 h-4 w-4" /></>}
              </Button>
            </div>
          </Card>
        </form>
      </div>
    </section>
  );
}
