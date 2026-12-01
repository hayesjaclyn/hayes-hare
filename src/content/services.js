import { images } from "./images";

/**
 * Service offering. `id` values are anchor targets used by the footer
 * (/services#brand-strategy etc.), so keep them in sync with site-config.
 */
export const services = [
  {
    id: "brand-strategy",
    eyebrow: "Foundation",
    title: "Brand strategy and messaging",
    body: "Every project starts with your core vision. We dig into your audience, your competitors and what makes you different, then turn it into positioning and messaging that sets the course for everything else.",
    deliverables: [
      "Discovery workshop",
      "Audience and competitor review",
      "Positioning statement",
      "Messaging framework and tone of voice",
    ],
    image: images.review,
  },
  {
    id: "visual-identity",
    eyebrow: "Identity",
    title: "Visual identity and logo systems",
    body: "Your logo, colours and type are the first handshake. We design a complete identity system, not just a mark, so your brand looks the same on a storefront sign, an Instagram post and an invoice.",
    deliverables: [
      "Primary logo and alternate marks",
      "Colour palette and typography",
      "Brand guidelines",
      "Social and print templates",
    ],
    image: images.identity,
    layout: "wide",
  },
  {
    id: "web-design",
    eyebrow: "Design",
    title: "UX/UI and design systems",
    body: "We map how visitors move through your site, then design every page to guide them toward action. Each site ships with its own design system, so new pages always match the ones that came before.",
    deliverables: [
      "Sitemap and user flows",
      "Wireframes",
      "High-fidelity page designs",
      "Reusable design system",
    ],
    image: images.desk,
  },
  {
    id: "development",
    eyebrow: "Build",
    title: "Custom websites, built to last",
    body: "We build custom, full-stack websites that are fast, secure and easy to update. No bloated templates, just clean code shaped around your brand and your goals.",
    deliverables: [
      "Responsive, custom-coded website",
      "Content management setup",
      "Performance and accessibility checks",
      "Launch and handover",
    ],
    image: images.pairing,
  },
  {
    id: "seo-and-maintenance",
    eyebrow: "Grow",
    title: "SEO and ongoing maintenance",
    body: "Launch day is a starting line. We handle technical SEO, content updates and site maintenance so your brand keeps showing up, loading fast and converting.",
    deliverables: [
      "Technical SEO setup",
      "Content integration",
      "Updates, backups and monitoring",
      "Monthly check-ins",
    ],
    image: images.plants,
  },
];

/** Process steps. Labels and titles match the homepage "How we build your brand" section. */
export const processSteps = [
  {
    eyebrow: "Step 01 · Discover",
    title: "We listen first",
    body: "We dig into your vision, market and goals to set the course.",
  },
  {
    eyebrow: "Step 02 · Strategy",
    title: "We map the route",
    body: "Positioning, messaging and a sitemap that everything else builds on.",
  },
  {
    eyebrow: "Step 03 · Craft",
    title: "We craft the look",
    body: "Identity and page designs, shaped with your feedback at every stage.",
  },
  {
    eyebrow: "Step 04 · Build",
    title: "We build it solid",
    body: "Custom development, testing on every screen size, then launch.",
  },
  {
    eyebrow: "Step 05 · Grow",
    title: "We keep it running",
    body: "Technical SEO, content updates and maintenance after launch.",
  },
];

/** Early access offer. Figures must match the homepage ($300 / $150 deposit). */
export const earlyAccess = {
  price: "$300",
  deposit: "$150",
  summary:
    "Pay just a $150 deposit today to lock in your date—the remaining $150 isn't due until we're finished.",
  includes: [
    "Custom website design and build, up to 8 pages",
    "Works on phones, tablets and desktops",
    "Easy updates to your text and photos",
    "Launch support",
  ],
  /** What the client supplies (see /terms#what-you-provide). */
  clientProvides: "You provide your text, logos and photos, and your domain and hosting (or we arrange them at extra cost).",
};
