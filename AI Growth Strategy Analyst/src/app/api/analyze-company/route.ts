import { NextResponse } from "next/server";

import { analyzeCompany } from "@/lib/analyze-company";
import { companyInputSchema } from "@/lib/schemas";

export const runtime = "nodejs";
export const maxDuration = 120;
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = companyInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid company information", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const result = await analyzeCompany(parsed.data);
    return NextResponse.json({
      ...result,
      companyName: parsed.data.companyName,
      analysisId: crypto.randomUUID(),
    }, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  } catch (error) {
    console.error("Analysis route failed", error);
    return NextResponse.json(
      { error: "Unable to complete the analysis. Please try again." },
      { status: 500 },
    );
  }
}
