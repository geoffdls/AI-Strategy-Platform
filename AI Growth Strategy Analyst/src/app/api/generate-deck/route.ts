import { NextResponse } from "next/server";
import { generateStrategyDeck } from "@/lib/pptx/generateStrategyDeck";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const body = await request.json() as {
      company?: unknown;
      analysis?: unknown;
    };
    if (!body.company || !body.analysis) {
      return NextResponse.json(
        { error: "Company information and strategy analysis are required." },
        { status: 400 },
      );
    }

    const bytes = await generateStrategyDeck(body.company, body.analysis);
    const companyRecord = body.company as Record<string, unknown>;
    const companyName = typeof companyRecord.companyName === "string"
      ? companyRecord.companyName
      : "strategy";
    const safeName = companyName
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase();

    return new Response(bytes as BodyInit, {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "Content-Disposition": `attachment; filename="${safeName || "strategy"}-executive-strategy-deck.pptx"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Executive strategy deck generation failed", error);
    return NextResponse.json(
      { error: "The PowerPoint could not be generated." },
      { status: 500 },
    );
  }
}
