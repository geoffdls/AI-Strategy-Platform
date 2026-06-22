import { POST as analyzeCompanyPost } from "@/app/api/analyze-company/route";

export const runtime = "nodejs";
export const maxDuration = 120;
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function POST(request: Request) {
  return analyzeCompanyPost(request);
}
