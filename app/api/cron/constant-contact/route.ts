import { NextResponse } from "next/server";
import { refreshConnection } from "@/lib/constant-contact-api";
import { rejectUnauthorizedCron } from "@/lib/cron";

/**
 * Weekly Vercel cron (vercel.json): refreshes the Constant Contact tokens so the refresh
 * token never sits unused for the 180 days after which it expires, even when nobody
 * subscribes for months. Vercel sends `Authorization: Bearer $CRON_SECRET`.
 */
export async function GET(request: Request): Promise<NextResponse> {
  const rejection = rejectUnauthorizedCron(request, "the Constant Contact refresh");
  if (rejection) return rejection;

  try {
    const result = await refreshConnection();
    return NextResponse.json({ result });
  } catch (error) {
    console.error("[cron] Constant Contact token refresh failed; reconnect it in /admin/settings.", error);
    return NextResponse.json({ error: "Refresh failed." }, { status: 502 });
  }
}
