import Link from "next/link";
import { ScheduledContent } from "@/components/scheduled-content";
import { SmartLink } from "@/components/smart-link";
import { formatEventDate, formatEventTimeRange, type Event } from "@/lib/events";
import { Markdown } from "@/lib/markdown";

/**
 * Upcoming events as cards. Pages fetch with getUpcomingEvents() and pass the rows in.
 * Each card disappears when its event ends, by the visitor's clock, even if the static page
 * was rendered before then (components/scheduled-content.tsx).
 */
export function EventList({ events }: { events: Event[] }) {
  const empty = (
    <p>
      No upcoming events are scheduled. Check back soon or{" "}
      <Link href="/newsletter">subscribe to our newsletter</Link> for announcements.
    </p>
  );
  if (events.length === 0) return empty;

  return (
    <ScheduledContent
      renderedAt={new Date().toISOString()}
      show="all"
      empty={empty}
      listClassName="grid gap-6 sm:grid-cols-2"
      items={events.map((event) => ({
        key: event.id,
        endsAt: event.endsAt.toISOString(),
        node: <EventCard event={event} />,
      }))}
    />
  );
}

function EventCard({ event }: { event: Event }) {
  return (
    <li className="flex flex-col gap-3 rounded-lg border border-asphalt/15 p-5">
      <h3>{event.title}</h3>
      <p>
        <time dateTime={event.startsAt.toISOString()}>
          {formatEventDate(event.startsAt)}
          <br />
          {formatEventTimeRange(event.startsAt, event.endsAt)}
        </time>
      </p>
      {event.locationName || event.address ? (
        <p>
          {event.locationName ? <span className="font-semibold">{event.locationName}</span> : null}
          {event.locationName && event.address ? <br /> : null}
          {event.address ? (
            <SmartLink
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.address)}`}
            >
              {event.address}
            </SmartLink>
          ) : null}
        </p>
      ) : null}
      {event.description.trim() ? (
        <div className="space-y-2">
          <Markdown source={event.description} />
        </div>
      ) : null}
      {event.registrationUrl ? (
        <p className="mt-auto pt-2">
          <SmartLink href={event.registrationUrl} className="btn btn-primary">
            Sign up
          </SmartLink>
        </p>
      ) : null}
    </li>
  );
}
