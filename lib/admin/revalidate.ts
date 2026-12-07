import { revalidatePath } from "next/cache";

/**
 * Public pages are static: they re-render on deploy, when purged here after an admin edit,
 * and nightly (app/api/cron/refresh-pages). Time-based revalidation was dropped to stay
 * inside the Vercel Hobby plan's Active CPU allowance; scheduled announcements and ending
 * events switch on time in the browser instead (components/scheduled-content.tsx).
 * Announcements and settings render in the root layout, so those purge everything.
 */

/** Bike Kitchen events show on /bike-kitchen, Bike Valet on /bike-valet, Other on the home page. */
export function revalidateEvents() {
  revalidatePath("/bike-kitchen");
  revalidatePath("/bike-valet");
  revalidatePath("/");
}

export function revalidateBoard() {
  revalidatePath("/about");
}

export function revalidateHomepageCards() {
  revalidatePath("/");
}

export function revalidateWholeSite() {
  revalidatePath("/", "layout");
}
