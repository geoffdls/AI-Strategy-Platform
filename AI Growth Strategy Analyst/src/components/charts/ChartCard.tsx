"use client";

import type { ReactNode } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface ChartCardProps {
  title: string;
  description: string;
  children: ReactNode;
  loading?: boolean;
  height?: number;
  insight?: string;
}

export function ChartCard({
  title,
  description,
  children,
  loading = false,
  height = 340,
  insight,
}: ChartCardProps) {
  return (
    <Card className="min-w-0 rounded-sm border-slate-200 shadow-none">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-base font-semibold text-slate-950">{title}</CardTitle>
            <CardDescription className="mt-1.5 max-w-2xl text-xs leading-5 text-slate-500">
              {description}
            </CardDescription>
          </div>
          <span className="shrink-0 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            AI analysis
          </span>
        </div>
      </CardHeader>
      <CardContent className="min-w-0 p-5 sm:p-6">
        {loading ? (
          <div className="space-y-3" style={{ height }}>
            <Skeleton className="h-5 w-2/5 rounded-sm" />
            <Skeleton className="h-[calc(100%-2rem)] w-full rounded-sm" />
          </div>
        ) : (
          <div className="min-w-0" style={{ height }}>{children}</div>
        )}
        {insight ? (
          <div className="mt-5 border-l-2 border-[#2f6289] bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-600">
            <span className="font-semibold text-slate-900">Executive readout: </span>{insight}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
