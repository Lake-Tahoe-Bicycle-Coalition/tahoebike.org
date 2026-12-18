/**
 * Content for the /bike-month page (app/bike-month/page.tsx).
 *
 * Tahoe Bike Month has its own site, tahoebikemonth.org (the bike-tracker app: sign-up,
 * Strava ride tracking, leaderboards, raffles). That site is taken offline outside the
 * season to save on hosting, so this page describes Bike Month all year and, while the
 * "Bike Month site is live" setting is on, sends people there to sign up.
 *
 * Everything here was taken from the bike-tracker repository as it stood after the 2026
 * season: the home, prizes and leaderboard pages (src/views/pages), the events and sponsors
 * in src/content/bike-month-content.json, and the scoring constants in src/config/constants.ts.
 * Review it after each season: update LAST_SEASON and the lists below from that year's app.
 */
import { isoDateInZone } from "@/lib/time";

/** Bike Month is June. */
const BIKE_MONTH_MONTH = 6;

/** Same arithmetic as the tracker's `yearsOperating` (2026 was the 21st year). */
const YEAR_ZERO = 2005;

/** The year of the next Bike Month that has not finished yet: this year until June 30, then next year. */
export function upcomingBikeMonthYear(now: Date = new Date()): number {
  const [year, month] = isoDateInZone(now).split("-").map(Number) as [number, number];
  return month > BIKE_MONTH_MONTH ? year + 1 : year;
}

/** "22nd" for 2027. */
export function bikeMonthOrdinal(year: number): string {
  const n = year - YEAR_ZERO;
  const lastTwo = n % 100;
  const suffix =
    lastTwo >= 11 && lastTwo <= 13 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th");
  return `${n}${suffix}`;
}

export const howItWorks = [
  {
    title: "Join",
    body: "Sign up as an individual, or create a team with your friends, family or coworkers.",
  },
  {
    title: "Ride",
    body: "Track your rides for free on Strava. Each ride during the month of June is an entry to win prizes from local businesses.",
  },
  {
    title: "Show up",
    body: "Take part in bike events all month long: group rides, bike path cleanups, Bike to Work Day and more.",
  },
] as const;

/**
 * The most recent season. Totals are rides logged June 1 to 30, 2026 (Pacific time) by
 * registered participants, counted from the September 2026 backup of the tracker database.
 */
export const LAST_SEASON = {
  year: 2026,
  stats: [
    { value: "598", label: "people signed up" },
    { value: "12,788", label: "bike rides logged" },
    { value: "95,000+", label: "miles ridden" },
    { value: "1,300+", label: "laps around the lake" },
  ],
  grandPrize: {
    name: "Lectric One e-bike",
    donor: "Gear Lab",
    donorUrl: "https://www.outdoorgearlab.com",
  },
} as const;

/** The kinds of events on the calendar, from the 2026 list. `href` is a page on this site. */
export const eventTypes: readonly { title: string; body: string; href?: `/${string}`; linkLabel?: string }[] = [
  {
    title: "Bike Month Kickoff",
    body: "Ride with friends to the official kick-off party, with live music.",
  },
  {
    title: "Bike to Work Day",
    body: "Ride your bike to work and send us a group photo with your colleagues. In Truckee, look out for refuel stations along the way with snacks and swag.",
  },
  {
    title: "Bike, Walk & Roll to School Days",
    body: "Students walk or ride to school to win bike safety prizes and take part in their school’s bike rodeo.",
    href: "/volunteer",
    linkLabel: "Volunteer at a school event",
  },
  {
    title: "Bike Path Cleanups",
    body: "Pick up litter from the bike paths in South Lake Tahoe and Truckee, then stay for prizes and festivities.",
  },
  {
    title: "Bike Kitchens",
    body: "Help us fix up donation bikes, or learn how to tune and repair your own from professional mechanics and volunteers.",
    href: "/bike-kitchen",
    linkLabel: "About the Bike Kitchen",
  },
  {
    title: "Community rides and festivals",
    body: "Bike events from around the region share the calendar, such as America’s Most Beautiful Bike Ride, the Tahoe Mountain Bike Festival, and TAMBA’s Tune-up Tuesdays at Bijou Bike Park.",
  },
];

/** 2026 sponsors and prize donors (the tracker's sponsor list, minus LTBC and TRPA, who run Bike Month). */
export const lastSeasonSponsors: readonly { name: string; url: string }[] = [
  { name: "Outdoor Gear Lab", url: "https://www.outdoorgearlab.com" },
  { name: "South Shore Bikes", url: "https://www.southshorebikestahoe.com/" },
  { name: "South Lake E-Bikes", url: "https://southlakeebikes.com/" },
  { name: "PT Revolution", url: "https://ptrevolution.com/" },
  { name: "Bio Spirit Spa", url: "https://www.massagetahoe.com/" },
  { name: "Keep Tahoe Blue", url: "https://www.keeptahoeblue.org/" },
  { name: "Blue Granite Climbing Gym", url: "https://bluegraniteclimbing.com/" },
  { name: "Tahoe Gear Exchange", url: "https://tahoegearexchange.com/" },
  { name: "Tahoe Brew Fest", url: "https://www.tahoebrewfest.com/" },
  { name: "Visit Lake Tahoe", url: "https://www.visitlaketahoe.com/" },
  { name: "South Lake Brewing Co.", url: "https://www.southlakebeer.com/" },
  { name: "Elevate Wellness", url: "https://www.elevate-wellness.com/" },
  { name: "Sonney’s BBQ Shack", url: "https://www.sonneysbbqshack.com/" },
  { name: "Lake Tahoe AleWorX", url: "https://www.laketahoealeworx.com/" },
  { name: "Cascade Kitchens", url: "https://cascadekitchenstahoe.com/" },
  { name: "Three Pines Coffee", url: "https://www.threepinescoffeecompany.com/" },
  { name: "Shoreline Tahoe", url: "https://shorelineoftahoe.com/" },
  { name: "Natural Grocers Incline Village", url: "https://www.naturalgrocers.com/" },
];
