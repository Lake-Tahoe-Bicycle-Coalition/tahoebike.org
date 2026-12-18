import Image from "next/image";
import Link from "next/link";
import { NewsletterSignupForm } from "@/components/newsletter-signup-form";
import { SmartLink } from "@/components/smart-link";
import {
  LAST_SEASON,
  bikeMonthOrdinal,
  eventTypes,
  howItWorks,
  lastSeasonSponsors,
  upcomingBikeMonthYear,
} from "@/lib/bike-month";
import { getSettings, settingIsTrue } from "@/lib/settings";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata({
  title: "Tahoe Bike Month",
  description:
    "Every June, Tahoe Bike Month is a month-long celebration of biking in Tahoe: ride your bike, track your rides to win prizes from local businesses, and join bike events all month long.",
  path: "/bike-month",
  image: {
    url: "/images/2026/12/bike-month-kickoff-ride.jpg",
    alt: "A large group of people riding bikes down a tree-lined street at the Tahoe Bike Month kickoff",
  },
});

/**
 * Tahoe Bike Month, described on this site. The sign-up and ride-tracking site
 * (settings.bike_month_url) is offline outside the season, so this page is where Bike Month
 * links go for most of the year; while `bike_month_site_live` is on, it points people there.
 * Content lives in lib/bike-month.ts.
 */
export default async function BikeMonthPage() {
  const settings = await getSettings();
  const siteLive = settingIsTrue(settings.bike_month_site_live);
  // Pages re-render nightly (app/api/cron/refresh-pages), so the year rolls over on its own on July 1.
  const year = upcomingBikeMonthYear();
  const sponsorEmailHref = `mailto:${settings.contact_email}?subject=${encodeURIComponent(`Tahoe Bike Month ${year}`)}`;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <header className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <h1>Tahoe Bike Month</h1>
          <p className="mt-3 text-xl font-semibold">
            A month-long celebration of biking in Tahoe, every June.
          </p>
          {siteLive ? (
            <>
              <p className="mt-4 text-lg">
                Tahoe Bike Month {year} runs June 1–30. Sign up, track your rides and see the
                events and leaderboards on the Tahoe Bike Month site.
              </p>
              <p className="mt-6 flex flex-wrap gap-3">
                <SmartLink href={settings.bike_month_url} className="btn btn-primary">
                  Sign up and ride
                </SmartLink>
                <Link href="/volunteer" className="btn btn-secondary">
                  Volunteer with us
                </Link>
              </p>
            </>
          ) : (
            <>
              <p className="mt-4 text-lg">
                Tahoe Bike Month returns <strong>June 1–30, {year}</strong>. The Tahoe Bike Month
                site, where you sign up and track your rides, is taking the off-season off and
                will be back in the spring.
              </p>
              <p className="mt-6 flex flex-wrap gap-3">
                <a href="#newsletter" className="btn btn-primary">
                  Tell me when sign-ups open
                </a>
                <Link href="/volunteer" className="btn btn-secondary">
                  Volunteer with us
                </Link>
              </p>
            </>
          )}
        </div>
        <Image
          src="/images/2026/12/tahoe-bike-month-logo.svg"
          alt="Tahoe Bike Month logo"
          width={220}
          height={220}
          priority
          className="h-auto w-[160px] max-w-full sm:w-[220px]"
        />
      </header>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
        <div className="prose-ltbc">
          <h2 className="mt-0!">Gather your friends, family, and coworkers</h2>
          <p>
            Together with the Tahoe Regional Planning Agency (TRPA), the Lake Tahoe Bicycle
            Coalition puts on Tahoe Bike Month every June. {year} will be our{" "}
            {bikeMonthOrdinal(year)} year. Ride your bike to work or school, around town, or just
            for fun!
          </p>
          <p>
            Tahoe Bike Month is all about riding your bike everywhere: to your friend’s house, to
            the beach, to the store, to school or work. Up a mountain, around the lake, along the
            trails or down the street. It is a challenge and a friendly competition, but
            ultimately we are all in this together, racking up the mileage in support of safe,
            healthy, and sustainable transportation and recreation.
          </p>
        </div>
        <Image
          src="/images/2026/12/bike-month-meadow-ride.webp"
          alt="Three people riding bikes along a boardwalk path through a golden meadow, with pine forest and snow-dusted mountains behind them"
          width={1440}
          height={1440}
          sizes="(min-width: 1024px) 544px, 100vw"
          className="aspect-4/3 h-auto w-full rounded-lg object-cover object-bottom"
        />
      </div>

      <section aria-labelledby="how-it-works-heading" className="mt-16">
        <h2 id="how-it-works-heading">How it works</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-3">
          {howItWorks.map((step, index) => (
            <li key={step.title} className="rounded-lg border border-asphalt/10 bg-white p-5">
              <h3>
                <span className="mr-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-safety align-middle text-lg">
                  {index + 1}
                </span>
                {step.title}
              </h3>
              <p className="mt-3">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="last-season-heading" className="mt-16 rounded-lg bg-deepwater p-6 text-white sm:p-10">
        <h2 id="last-season-heading">Tahoe Bike Month {LAST_SEASON.year} in numbers</h2>
        <dl className="mt-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {LAST_SEASON.stats.map((stat) => (
            // Number above its label visually; <dt> still comes first in the markup.
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-white/85">{stat.label}</dt>
              <dd className="font-heading text-4xl font-extrabold text-safety sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="prizes-heading" className="prose-ltbc">
          <h2 id="prizes-heading" className="mt-0!">
            Track your rides to win prizes
          </h2>
          <p>
            Sign up with Strava to track your rides throughout Tahoe Bike Month. Every ride is an
            entry in the weekly raffles for prizes from local businesses, and another chance at
            the grand prize drawn at the end of the month. In {LAST_SEASON.year} the grand prize
            was a {LAST_SEASON.grandPrize.name}, donated by{" "}
            <SmartLink href={LAST_SEASON.grandPrize.donorUrl}>{LAST_SEASON.grandPrize.donor}</SmartLink>
            .
          </p>
          <p>
            Prizes also go to those who top the leaderboards for most rides, miles, and elevation
            gain. We celebrate everybody’s biggest ride of the month and those who encourage
            others to sign up, too. There’s a category for everyone! And everybody who rides
            every day, or collects all of the badges on their profile, wins some Bike Month swag.
          </p>
          <h3>Ride as a team</h3>
          <p>
            Create or join a team with your friends or your workplace to compete together on the
            team leaderboards. In {LAST_SEASON.year}, riders earned a point for their team with
            every mile they rode, up to 5 miles per day, so riding a little every day counted for
            more than one big ride. Teams also earned two bonus points for each person who joined.
            Big teams are encouraged so we can get everybody riding their bikes!
          </p>
        </section>

        <section aria-labelledby="events-heading">
          <h2 id="events-heading">Events all month long</h2>
          <p className="mt-4">
            The {year} calendar will be announced in the spring. Here is what was on in{" "}
            {LAST_SEASON.year}:
          </p>
          <ul className="mt-6 space-y-5">
            {eventTypes.map((event) => (
              <li key={event.title} className="border-l-4 border-safety pl-4">
                <h3 className="text-lg">{event.title}</h3>
                <p className="mt-1">
                  {event.body}
                  {event.href && event.linkLabel ? (
                    <>
                      {" "}
                      <Link href={event.href}>{event.linkLabel}</Link>.
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="business-heading" className="mt-16 grid items-center gap-10 lg:grid-cols-2">
        <Image
          src="/images/2026/12/bike-month-kickoff-ride.jpg"
          alt="A large group of people riding bikes down a tree-lined street at the Tahoe Bike Month kickoff"
          width={980}
          height={980}
          sizes="(min-width: 1024px) 544px, 100vw"
          className="aspect-4/3 h-auto w-full rounded-lg object-cover"
        />
        <div className="prose-ltbc">
          <h2 id="business-heading" className="mt-0!">
            Get your organization involved
          </h2>
          <p>
            If you own or work at a business that would like to take part, please consider
            donating a prize or sharing Tahoe Bike Month with your team. Workplace teams compete
            on their own leaderboard, and prize sponsors are featured on the Tahoe Bike Month
            site all month.
          </p>
          <p>
            <a href={sponsorEmailHref} className="btn btn-secondary">
              Email {settings.contact_email}
            </a>
          </p>
        </div>
      </section>

      <section aria-labelledby="sponsors-heading" className="mt-16">
        <h2 id="sponsors-heading">Thank you to our {LAST_SEASON.year} sponsors</h2>
        <p className="mt-4 max-w-3xl">
          Tahoe Bike Month is organized by the Lake Tahoe Bicycle Coalition and the{" "}
          <SmartLink href="https://www.trpa.gov/">Tahoe Regional Planning Agency</SmartLink>, and
          the prizes come from these local businesses and organizations:
        </p>
        <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {lastSeasonSponsors.map((sponsor) => (
            <li key={sponsor.name}>
              <SmartLink href={sponsor.url}>{sponsor.name}</SmartLink>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 max-w-3xl">
        <NewsletterSignupForm
          id="newsletter"
          heading={siteLive ? "Newsletter" : "Hear when sign-ups open"}
          intro={
            siteLive
              ? undefined
              : `Subscribe to our newsletter and we’ll let you know when sign-ups open for Tahoe Bike Month ${year}, along with the latest biking news and volunteer opportunities.`
          }
          archiveHref="/newsletter"
        />
      </div>
    </div>
  );
}
