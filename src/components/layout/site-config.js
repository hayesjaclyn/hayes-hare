/**
 * Single source of truth for site navigation.
 * The Navbar, Footer and placeholder routes all read from here, so a link
 * only ever needs to change in one place.
 *
 * `href: null` = destination not decided yet (e.g. social profile URLs).
 * Those links render as plain text until a real URL is added.
 */

export const siteName = "Hayes & Hare";

/**
 * LAUNCH MODE — the early access launch site.
 * On (the default): only the routes in `launchRoutes` are live; every other
 * URL redirects to the homepage (src/middleware.js), the homepage shows just
 * the hero and the early access card, and the navbar and footer are slimmed
 * down. Set NEXT_PUBLIC_LAUNCH_MODE=false (e.g. in Vercel's environment
 * variables) to bring back the full site. Nothing else needs to change.
 */
export const LAUNCH_MODE = process.env.NEXT_PUBLIC_LAUNCH_MODE !== "false";
export const launchRoutes = ["/", "/about", "/start", "/terms"];
/** Plain links shown in launch mode (navbar before "Get early access", and the footer). */
export const launchNav = [{ label: "About", href: "/about" }];

export const logo = {
  src: "/logo-botanical.png", // 384×387 botanical engraved badge (Dec 2026); source in reference/brand/
  width: 384,
  height: 387,
  alt: "Hayes & Hare — Branding & Web",
};

/** Insights topics — also used to generate /insights/[slug] pages. */
export const insightTopics = [
  {
    slug: "brand-strategy",
    label: "Brand strategy",
    description:
      "How we turn a core vision into positioning, messaging and a brand people remember.",
  },
  {
    slug: "web-design",
    label: "Web design",
    description:
      "Notes on UX/UI, layout and building sites that attract, engage and convert.",
  },
  {
    slug: "seo",
    label: "SEO",
    description:
      "Technical SEO, content integration and keeping a site growing after launch.",
  },
];

export const mainNav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  {
    label: "Insights",
    href: "/insights",
    children: insightTopics.map((t) => ({
      label: t.label,
      href: `/insights/${t.slug}`,
    })),
  },
];

/**
 * Contact details. Leave as null until confirmed; the contact page and
 * footer hide anything that isn't set.
 */
export const contactDetails = {
  email: null, // e.g. "hello@yourdomain.com"
  bookingUrl: null, // e.g. a Calendly link for intro calls
  responseTime: "one business day",
};

export const navCtas = {
  secondary: { label: "Login", href: "/login" },
  primary: { label: "Get early access", href: "/start" },
};

export const footerNav = [
  {
    title: "Work",
    links: [
      { label: "Case studies", href: "/work#case-studies" },
      { label: "Live sites", href: "/work#live-sites" },
      { label: "Before & after", href: "/work#before-and-after" },
      { label: "Client results", href: "/work#client-results" },
      { label: "Portfolio", href: "/work" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Brand strategy", href: "/services#brand-strategy" },
      { label: "Visual identity", href: "/services#visual-identity" },
      { label: "Web design", href: "/services#web-design" },
      { label: "Development", href: "/services#development" },
      { label: "SEO & maintenance", href: "/services#seo-and-maintenance" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our team", href: "/about#team" },
      { label: "Our process", href: "/services#process" },
      { label: "Philosophy", href: "/about#philosophy" },
      { label: "Careers", href: "/about#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "LinkedIn", href: null, external: true },
      { label: "Instagram", href: null, external: true },
      { label: "Dribbble", href: null, external: true },
      { label: "Behance", href: null, external: true },
      { label: "Client login", href: "/login" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms and conditions", href: "/terms" },
      { label: "Accessibility statement", href: "/accessibility" },
      { label: "Start a project", href: "/start" },
      { label: "Early access", href: "/#early-access" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights & journal", href: "/insights" },
      { label: "FAQ", href: "/faq" },
      { label: "Support", href: "/contact#support" },
      { label: "Book a call", href: "/contact#book-a-call" },
      { label: "Email us", href: null, external: true },
    ],
  },
];

/**
 * Content for routes that don't have designed pages yet.
 * Each `sections` entry becomes an anchor target, so footer links like
 * /work#case-studies land somewhere real.
 */
export const placeholderPages = {
  login: {
    eyebrow: "Client login",
    title: "Client login",
    description: "Access your project files, updates and invoices.",
    sections: [],
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy policy",
    description: "How Hayes & Hare collects, uses and protects your information.",
    sections: [],
  },
  accessibility: {
    eyebrow: "Legal",
    title: "Accessibility statement",
    description: "Our commitment to sites everyone can use.",
    sections: [],
  },
};

/** True when `pathname` is `href` or a child route of it. */
export function isActivePath(pathname, href) {
  if (!href || href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
