import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SmartLink } from "@/components/smart-link";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/site-metadata";

/**
 * Fundraising page for the Active Transportation Manager position.
 *
 * Unlisted for now: not linked from the nav, footer, sitemap, or any other page, and
 * marked noindex. Anyone with the link can view it.
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Active Transportation Manager Fund",
    description:
      "Help the Lake Tahoe Bicycle Coalition hire a full-time Active Transportation Manager to grow Bike Valet, the Bike Kitchen, and bike safety education across the Tahoe Basin and Truckee.",
    path: "/active-transportation-manager",
    image: {
      url: "/images/2026/12/bike-valet-2023-volunteers.jpg",
      alt: "Three smiling volunteers at a Free Bike Valet table under a blue canopy, with rows of parked bikes and tall pines behind them",
    },
  }),
  robots: { index: false, follow: false },
};

/**
 * PayPal pay link for gifts to this fund (LTBC's hosted button MM3WSPZG69XS4). The donor
 * enters the amount on PayPal's page, which offers PayPal, Venmo, Apple Pay, and card, and
 * tags each payment with the item name "Active Transportation Manager". The pay link does
 * not accept a prefilled amount, so the page has no preset gift buttons.
 */
const PAYPAL_GIFT_URL = "https://www.paypal.com/ncp/payment/MM3WSPZG69XS4";
const LEGAL_NAME = "Lake Tahoe Bicycle Coalition";
const EIN = "27-1448444";
/** What donors write on the memo line or grant purpose. */
const DESIGNATION = "Active Transportation Manager";

const labelClass =
  "font-heading font-extrabold uppercase tracking-widest text-tahoe-deep";
const cardClass =
  "flex flex-col gap-3 rounded-lg border-2 border-asphalt/12 p-6";
const giveCardClass =
  "flex flex-col gap-3.5 rounded-lg border-2 border-asphalt/12 p-6";

const programs = [
  {
    title: "Bike safety education in schools",
    body: "Classroom lessons, bike rodeos, Bike and Walk to School days, and bike buses, plus guidance for parents on e-bikes and choosing the right equipment for their kids’ ages.",
    proof:
      "In 2026 we piloted bike safety education in local schools, and the impact was clear: 572 students in classroom lessons, 975+ at bike rodeos, and 466 at Bike and Walk to School events.",
  },
  {
    title: "Bike Valet",
    body: "Free, secure bike parking at more community events around the lake, so riding is the easy way to get there and fewer cars compete for parking.",
    proof:
      "In 2026, the Bike Valet parked 2,607 bikes at 42 community events around the lake.",
    more: { href: "/bike-valet", label: "About Bike Valet" },
  },
  {
    title: "Bike Kitchen",
    body: "More fix-up events in more communities, more trained volunteer mechanics, and more donated bikes refurbished for neighbors who need them.",
    proof:
      "2026: 14 events in South Lake Tahoe, Truckee, and Kings Beach, with 124 people helped and 127 bikes serviced.",
    more: { href: "/bike-kitchen", label: "About Bike Kitchen" },
  },
];

/** From the 2026 Bike Kitchen recap. */
const photos = [
  {
    src: "/images/2026/12/bike-kitchen-2026-mechanics.jpg",
    alt: "Two smiling volunteer mechanics adjusting a bright green bike on a repair stand",
    position: "object-center",
  },
  {
    src: "/images/2026/12/bike-kitchen-2026-repair-stand.jpg",
    alt: "Two people working together on a green bike clamped upside down in a repair stand at an outdoor Bike Kitchen",
    position: "object-[center_30%]",
  },
  {
    src: "/images/2026/12/bike-kitchen-2026-kings-beach.jpg",
    alt: "Volunteers repairing bikes on stands on a lawn under pine trees at a Kings Beach Bike Kitchen",
    position: "object-center",
  },
];

const timeline = [
  { when: "Winter 2027", what: "Fundraising and recruitment" },
  {
    when: "Summer 2027",
    what: "Kick-off year-round programming",
  },
  {
    when: "2028",
    what: "A second full year of programs, and a long-term funding plan",
  },
];

export default async function ActiveTransportationManagerPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto w-full max-w-6xl px-4">
      <div className="grid items-center gap-10 py-12 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <p className={labelClass}>Fundraising drive</p>
          <h1>Help Tahoe become even more bicycle friendly</h1>
          <p className="max-w-3xl text-lg">
            For more than 20 years, the Lake Tahoe Bicycle Coalition’s
            volunteer-run programs have improved bicycle access across the
            region. Those programs now have more demand than volunteers alone
            can meet. We are raising $100,000 per year for two years to hire a
            full-time Active Transportation Manager who will grow Bike Valet,
            the Bike Kitchen, and bike safety education in schools across the
            Tahoe Basin and Truckee.
          </p>
          <p className="flex flex-wrap gap-3">
            <a href="#give" className="btn btn-primary">
              Give now
            </a>
            <a href="#role" className="btn btn-secondary">
              About the role
            </a>
          </p>
        </div>
        <div className="relative aspect-3/2 min-w-0 overflow-hidden rounded-lg">
          <Image
            src="/images/2026/12/bike-valet-2023-volunteers.jpg"
            alt="Three smiling volunteers at a Free Bike Valet table under a blue canopy, with rows of parked bikes and tall pines behind them"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[center_45%]"
          />
        </div>
      </div>

      <section
        aria-labelledby="why-heading"
        className="flex flex-col gap-4 pt-16"
      >
        <h2 id="why-heading">Why now</h2>
        {/* Headings wrap to different line counts; subgrid rows keep every paragraph's top aligned. */}
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-4 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-4">
            <h3>E-bikes changed who rides</h3>
            <p>
              Kids are riding farther and faster than ever, often on e-bikes.
              Children ages 10–14 already have the highest rate of bike injuries
              that send them to the ER. Hands-on lessons teach them to control
              their bikes, read traffic, and make safe choices before a mistake
              turns into an injury. Kids in Washoe County have a dedicated Safe
              Routes to School coordinator. Kids in Truckee and the rest of the
              Basin deserve the same.
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-4 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-4">
            <h3>Our volunteers are ready to do more</h3>
            <p>
              Volunteers run Bike Valet and the Bike Kitchen, and they show up
              when someone organizes them. With just a part-time seasonal
              coordinator, we recruited 101 volunteers and grew Bike Valet by
              56% in 2025, then grew the North Tahoe and Truckee Bike Kitchens
              from 3 events to 8 in 2026. A full-time manager makes every
              volunteer hour go further.
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-4 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-4">
            <h3>Our trails are busier than ever</h3>
            <p>
              Tahoe and Truckee have built miles of new trails and bike lanes,
              and more people are using them. Safety lessons, fix-up events, and
              free bike parking help more people ride them with confidence, and
              every bike trip is one less car in summer traffic.
            </p>
          </div>
        </div>
      </section>

      <section
        id="role"
        aria-labelledby="role-heading"
        className="flex flex-col gap-4 pt-16"
      >
        <h2 id="role-heading">Building on programs that work</h2>
        <p className="max-w-3xl text-lg">
          One full-time person, working year-round across the Tahoe Basin and
          Truckee, to grow three programs that already work.
        </p>
        <ul className="grid gap-x-8 gap-y-6 md:grid-cols-3">
          {programs.map((program) => (
            <li key={program.title} className={`min-w-0 ${cardClass}`}>
              <h3>{program.title}</h3>
              <p>{program.body}</p>
              <p className="border-l-4 border-safety pl-3 text-sm">
                {program.proof}
              </p>
              {program.more ? (
                <p className="mt-auto pt-2 text-sm">
                  <Link href={program.more.href}>{program.more.label}</Link>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4">
          <p>Behind all three, the manager will:</p>
          <ul className="flex list-disc flex-col gap-1 pl-6">
            <li>
              Recruit, train, and support volunteers and volunteer mechanics.
            </li>
            <li>
              Be the steady point of contact for schools, event organizers,
              local governments, and health and transportation agencies.
            </li>
            <li>Track results and report them to funders and the community.</li>
          </ul>
        </div>
        <ul
          className="grid grid-cols-3 gap-2 sm:gap-4"
          aria-label="Photos from 2026 Bike Kitchen events"
        >
          {photos.map((photo) => (
            <li
              key={photo.src}
              className="relative aspect-4/3 overflow-hidden rounded-lg"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 72rem) 380px, 33vw"
                className={`object-cover ${photo.position}`}
              />
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="funding-heading"
        className="flex flex-col gap-4 pt-16"
      >
        <h2 id="funding-heading">The funding plan</h2>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-4">
            <h3>A shared regional investment</h3>
            <p>
              The position serves the whole region, so the region is funding it
              together. So far, the Tahoe Regional Planning Agency, El Dorado
              County, Town of Truckee, and Barton Health have committed $105,000
              over two years. North Tahoe Community Alliance and Lake Tahoe
              Visitors Authority are also funding Bike Valet operations.
            </p>
            <p>
              Community gifts fund the rest, and show interest from the people
              who live and ride here.
            </p>
            <h3 className="mt-4">Where the money goes</h3>
            <p>
              Funds raised cover the manager’s pay and benefits along with some
              of the program expenses that come with running Bike Valet, the
              Bike Kitchen, and school education across the region.
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            <h3>Timeline</h3>
            <ol className="flex flex-col gap-4 border-l-2 border-asphalt/12 pl-5">
              {timeline.map((step) => (
                <li key={step.when}>
                  <p className={labelClass}>{step.when}</p>
                  <p>{step.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="give"
        aria-labelledby="give-heading"
        className="flex flex-col gap-4 pt-16"
      >
        <h2 id="give-heading">
          Give to the Active Transportation Manager fund
        </h2>
        <div className="grid gap-10 lg:grid-cols-2">
          <p className="text-lg">
            The Lake Tahoe Bicycle Coalition is a 501(c)(3) nonprofit, and
            donations are tax-deductible to the extent allowed by law.
          </p>
        </div>
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
          <section
            aria-labelledby="give-online-heading"
            className={`min-w-0 bg-neutral-100 ${giveCardClass}`}
          >
            <h3 id="give-online-heading">Give online</h3>
            <p>
              Give any amount with PayPal, Venmo, Apple Pay, or a credit or
              debit card.
            </p>
            <SmartLink
              href={PAYPAL_GIFT_URL}
              className="btn btn-primary self-start"
            >
              Give now
            </SmartLink>
            <p className="text-sm">Secure checkout on PayPal in a new tab.</p>
          </section>

          <section
            aria-labelledby="give-check-heading"
            className={`min-w-0 ${giveCardClass}`}
          >
            <h3 id="give-check-heading">Mail a check</h3>
            <p>
              Make it payable to <strong>{LEGAL_NAME}</strong> and write{" "}
              <strong>{DESIGNATION}</strong> on the memo line.
            </p>
            <p>
              {LEGAL_NAME}
              <br />
              {settings.mailing_address}
            </p>
            <p className="text-sm">
              No card fees, so every dollar goes to the position.
            </p>
          </section>

          <section
            aria-labelledby="give-daf-heading"
            className={`min-w-0 ${giveCardClass}`}
          >
            <h3 id="give-daf-heading">Donor-advised fund</h3>
            <p>
              Recommend a grant to <strong>{LEGAL_NAME}</strong> (EIN {EIN}) and
              enter <strong>{DESIGNATION}</strong> as the purpose.
            </p>
            <p>Grant checks go to {settings.mailing_address}.</p>
            <p className="text-sm">
              No card fees, and often the most tax-efficient way to give.
            </p>
          </section>
        </div>
        <div className="flex flex-col gap-4 rounded-lg bg-tahoe/10 p-6">
          <h3>Businesses, larger gifts, and two-year pledges</h3>
          <p className="max-w-3xl">
            Want to sponsor the position, pledge a gift for each of the two
            years, or talk it through first? Email{" "}
            <a href={`mailto:${settings.contact_email}`}>
              {settings.contact_email}
            </a>{" "}
            and a board member will get back to you.
          </p>
        </div>
      </section>
    </div>
  );
}
