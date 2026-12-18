/** Primary navigation. Mirrors the WordPress "Primary" menu tree. */
/** `href` is a site path or an external URL; SmartLink opens external ones in a new tab. */
export type NavLink = { label: string; href: string };
export type NavItem = NavLink & {
  children?: NavLink[];
  /** Label for a link to the parent page inside its dropdown, when the parent is a real index page. */
  indexLabel?: string;
  /** Render as a call-to-action button in the desktop header. */
  emphasis?: true;
};

/**
 * The header menu. `bikeMonthHref` is where "Tahoe Bike Month" goes: the Bike Month site
 * in season, this site's /bike-month page otherwise (bikeMonthHref() in lib/settings.ts).
 */
export const primaryNav = (bikeMonthHref: string): NavItem[] => [
  { label: "Join", href: "/join" },
  { label: "Volunteer", href: "/volunteer" },
  {
    label: "Programs",
    href: "/programs",
    indexLabel: "All Programs",
    children: [
      { label: "Tahoe Bike Month", href: bikeMonthHref },
      { label: "Interactive Bike Map", href: "https://map.tahoebike.org/" },
      { label: "Printable Bike Map", href: "/print-bike-map" },
      { label: "Bike Kitchen", href: "/bike-kitchen" },
      { label: "Bike Racks", href: "/bike-racks" },
      { label: "Bike Valet", href: "/bike-valet" },
      { label: "Bike Safety", href: "/bike-safety" },
      { label: "Advocacy", href: "/advocacy" },
    ],
  },
  {
    label: "Learn More",
    href: "/about",
    // About is the index page here, so it is the indexLabel rather than a child: the phone
    // menu already links "Learn More" to /about, and a child would list About twice.
    indexLabel: "About",
    children: [
      { label: "Newsletter", href: "/newsletter" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { label: "Donate", href: "/join#donate", emphasis: true },
];

/** Footer link columns. Mirrors the WordPress footer layout. */
export const footerColumns = (bikeMonthHref: string): { heading: string; links: NavLink[] }[] => [
  {
    heading: "About",
    links: [
      { label: "Home", href: "/" },
      { label: "Board of Directors", href: "/about" },
      { label: "Programs", href: "/programs" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Interactive Bike Map", href: "https://map.tahoebike.org/" },
      { label: "Bike Month", href: bikeMonthHref },
      { label: "Bike Safety", href: "/bike-safety" },
      { label: "Bike Valet", href: "/bike-valet" },
    ],
  },
  {
    heading: "Get Involved",
    links: [
      { label: "Join Us", href: "/join" },
      { label: "Volunteer", href: "/volunteer" },
      { label: "Donate", href: "/join#donate" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

/** Every public page path, used by the sitemap. */
export const publicPaths = [
  "/",
  "/join",
  "/volunteer",
  "/programs",
  "/bike-month",
  "/bike-kitchen",
  "/bike-valet",
  "/bike-racks",
  "/bike-safety",
  "/advocacy",
  "/print-bike-map",
  "/about",
  "/newsletter",
  "/contact",
  "/privacy-policy",
] as const;
