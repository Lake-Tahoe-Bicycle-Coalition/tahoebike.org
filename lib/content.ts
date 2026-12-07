import { prisma } from "@/lib/db";
import type {
  Announcement,
  BoardMember,
  Event,
  HomepageCard,
  Program,
} from "@/lib/generated/prisma/client";

/**
 * Every database read behind the public pages lives here (site settings are read in
 * lib/settings.ts through the same `readOrFallback`).
 *
 * Failure policy (docs/OPEN_QUESTIONS.md Q42): a failed read THROWS in production and
 * during `next build`. Public pages are statically regenerated after admin edits and
 * nightly, and a regeneration that throws leaves the last good page in the cache, whereas one that
 * returned code defaults would cache a page with default prices, no board and no events.
 * A build that cannot reach the database fails instead of deploying default content.
 * Only `next dev` falls back, so the site stays browsable while the local database is down.
 */
export async function readOrFallback<T>(label: string, read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (error) {
    if (process.env.NODE_ENV !== "development") throw error;
    console.error(`[content] Could not load ${label}; using the fallback (development only).`, error);
    return fallback;
  }
}

/**
 * Announcements that have not ended, live or scheduled, most recently started first. The
 * banner shows the first one that is live by the visitor's clock (components/scheduled-content.tsx),
 * so a scheduled announcement appears on time on a page that was rendered earlier.
 */
export function getCurrentAndScheduledAnnouncements(): Promise<Announcement[]> {
  return readOrFallback(
    "announcements",
    () =>
      prisma.announcement.findMany({
        where: { endsAt: { gte: new Date() } },
        orderBy: { startsAt: "desc" },
      }),
    [],
  );
}

/**
 * Active homepage cards in display order. `createdAt` breaks ties so two cards that
 * share a sortOrder render in the same order as the admin list, not at random.
 */
export function getHomepageCards(): Promise<HomepageCard[]> {
  return readOrFallback(
    "homepage cards",
    () =>
      prisma.homepageCard.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
    [],
  );
}

/** Active board members and advisors in display order (same tiebreak as the cards). */
export async function getBoard(): Promise<{ board: BoardMember[]; advisors: BoardMember[] }> {
  const members = await readOrFallback(
    "board members",
    () =>
      prisma.boardMember.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
    [],
  );
  return {
    board: members.filter((member) => !member.isAdvisor),
    advisors: members.filter((member) => member.isAdvisor),
  };
}

/**
 * Events that have not ended yet, soonest first. Optionally limited to one program.
 * EventList hides any that end after the page was rendered.
 */
export function getUpcomingEvents(program?: Program): Promise<Event[]> {
  return readOrFallback(
    "events",
    () =>
      prisma.event.findMany({
        where: { endsAt: { gte: new Date() }, ...(program ? { program } : {}) },
        orderBy: { startsAt: "asc" },
      }),
    [],
  );
}
