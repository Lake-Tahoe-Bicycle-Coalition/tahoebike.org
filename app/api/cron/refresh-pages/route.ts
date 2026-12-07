import { NextResponse } from "next/server";
import { revalidateWholeSite } from "@/lib/admin/revalidate";
import { rejectUnauthorizedCron } from "@/lib/cron";

/**
 * Daily Vercel cron (vercel.json), just after midnight Pacific. Public pages are static and
 * only re-render on deploy or admin saves (lib/admin/revalidate.ts). Scheduled announcements
 * and ending events already switch on time in the browser (components/scheduled-content.tsx);
 * this nightly purge drops the ended ones from the HTML and picks up new newsletter issues.
 * Each page then re-renders once, on its next visit.
 */
export async function GET(request: Request): Promise<NextResponse> {
  const rejection = rejectUnauthorizedCron(request, "the nightly page refresh");
  if (rejection) return rejection;

  revalidateWholeSite();
  return NextResponse.json({ revalidated: true });
}
