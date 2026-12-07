import { ScheduledContent } from "@/components/scheduled-content";
import { SmartLink } from "@/components/smart-link";
import { getCurrentAndScheduledAnnouncements } from "@/lib/content";

/**
 * Site-wide banner for the most recently started Announcement that is live
 * (startsAt <= now <= endsAt). Every announcement that has not ended is rendered into the
 * static page and the visitor's clock picks the live one, so a banner starts and stops at
 * its scheduled time without re-rendering the page. Renders nothing when none is live.
 */
export async function AnnouncementBanner() {
  const announcements = await getCurrentAndScheduledAnnouncements();
  if (announcements.length === 0) return null;

  const linkClass = "font-bold text-asphalt decoration-asphalt/50 hover:decoration-asphalt";

  return (
    <ScheduledContent
      renderedAt={new Date().toISOString()}
      show="first"
      items={announcements.map((announcement) => ({
        key: announcement.id,
        startsAt: announcement.startsAt.toISOString(),
        endsAt: announcement.endsAt.toISOString(),
        node: (
          <aside role="note" aria-label="Announcement" className="bg-safety text-asphalt">
            <p className="mx-auto w-full max-w-6xl px-4 py-3 text-center">
              {announcement.message}
              {announcement.linkUrl ? (
                <>
                  {" "}
                  <SmartLink href={announcement.linkUrl} className={linkClass}>
                    Learn more
                  </SmartLink>
                </>
              ) : null}
            </p>
          </aside>
        ),
      }))}
    />
  );
}
