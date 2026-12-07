import { NextResponse } from "next/server";

/**
 * Checks that a request comes from Vercel Cron, which sends `Authorization: Bearer $CRON_SECRET`.
 * Returns an error response to send back, or null when the request may proceed.
 */
export function rejectUnauthorizedCron(request: Request, job: string): NextResponse | null {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error(`[cron] CRON_SECRET is not set; ${job} did not run.`);
    return NextResponse.json({ error: "CRON_SECRET is not set." }, { status: 503 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  return null;
}
