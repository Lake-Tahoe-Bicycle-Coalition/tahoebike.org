"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";

/**
 * Shows server-rendered items only during their time window, judged by the visitor's clock.
 *
 * Public pages are static and re-render only after an admin edit, a deploy, or the nightly
 * cron (app/api/cron/refresh-pages), so a page can be hours old when an announcement is due
 * to start or an event ends. The server renders every item that has not ended yet, with its
 * window; this component hides the ones outside it and re-renders at the next start or end
 * time, so the change happens at that minute without re-rendering on the server.
 *
 * The first render uses the server's render time, so it matches the static HTML; the real
 * time takes over right after hydration.
 */
export type ScheduledItem = {
  key: string;
  /** ISO timestamps. Omit `startsAt` for items that are visible until they end. */
  startsAt?: string;
  endsAt: string;
  node: ReactNode;
};

type Props = {
  items: ScheduledItem[];
  /** ISO time the server rendered the page. */
  renderedAt: string;
  /** "first": only the first visible item (banners). "all": every visible item, in order. */
  show: "first" | "all";
  /** Rendered when no item is visible. */
  empty?: ReactNode;
  /** When set, the visible items (which should be `<li>`s) are wrapped in a `<ul>` with this class. */
  listClassName?: string;
};

/** setTimeout overflows above 2^31 - 1 ms (about 24.8 days). */
const MAX_TIMEOUT_MS = 2_147_483_647;

function isVisible(item: ScheduledItem, now: number): boolean {
  const starts = item.startsAt ? Date.parse(item.startsAt) : -Infinity;
  return starts <= now && now <= Date.parse(item.endsAt);
}

function nextBoundary(items: ScheduledItem[], now: number): number | null {
  let next: number | null = null;
  for (const item of items) {
    // A window is inclusive of its end, so the item disappears just after endsAt.
    const times = [item.startsAt ? Date.parse(item.startsAt) : null, Date.parse(item.endsAt) + 1];
    for (const time of times) {
      if (time !== null && time > now && (next === null || time < next)) next = time;
    }
  }
  return next;
}

export function ScheduledContent({ items, renderedAt, show, empty = null, listClassName }: Props) {
  const [now, setNow] = useState(() => Date.parse(renderedAt));

  // After hydration, switch from the server's render time to the visitor's clock.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- must run after hydration so the first render matches the static HTML
    setNow(Date.now());
  }, []);

  // Re-render when the next item starts or ends.
  useEffect(() => {
    const next = nextBoundary(items, now);
    if (next === null) return;
    const delay = Math.min(Math.max(next - Date.now(), 0), MAX_TIMEOUT_MS);
    const timer = setTimeout(() => setNow(Date.now()), delay);
    return () => clearTimeout(timer);
  }, [items, now]);

  const visible = items.filter((item) => isVisible(item, now));
  if (visible.length === 0) return <>{empty}</>;

  const shown = show === "first" ? visible.slice(0, 1) : visible;
  const nodes = shown.map((item) => <Fragment key={item.key}>{item.node}</Fragment>);
  return listClassName === undefined ? <>{nodes}</> : <ul className={listClassName}>{nodes}</ul>;
}
