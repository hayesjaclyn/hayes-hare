import { images } from "./images";

/**
 * Case studies, shown on /work and /work/[slug].
 *
 * PLACEHOLDER CONTENT: these names, summaries and results match the
 * homepage's placeholder projects. Replace every project, figure and
 * before/after image with real, verifiable client work before launch.
 * Published results must be true.
 */
export const projects = [
  {
    slug: "northline-coffee",
    name: "Northline Coffee",
    industry: "Café and roastery",
    summary: "Rebrand and e-commerce site that boosted online sales by 40%.",
    tags: ["Branding", "Web design", "Development"],
    image: images.project1,
    before: images.project5,
    after: images.project1,
    challenge:
      "Northline had loyal regulars but a dated logo and a website that couldn't take online orders. New customers weren't finding them, and wholesale enquiries came in by phone.",
    approach:
      "We repositioned Northline as a neighbourhood roaster with big-city craft, built a warmer identity around their roasting process, and launched an online shop with subscriptions and wholesale ordering.",
    deliverables: [
      "Brand strategy",
      "Logo and identity system",
      "Packaging labels",
      "E-commerce website",
    ],
    outcomes: [
      { value: "40%", label: "Increase in online sales" },
      { value: "6 weeks", label: "From kickoff to launch" },
      { value: "3x", label: "More wholesale enquiries" },
    ],
    liveUrl: null,
  },
  {
    slug: "summit-outfitters",
    name: "Summit Outfitters",
    industry: "Outdoor retail",
    summary: "Full brand overhaul and custom Shopify store for outdoor gear.",
    tags: ["Branding", "Web design"],
    image: images.project2,
    before: images.project4,
    after: images.project2,
    challenge:
      "A strong in-store reputation didn't carry online. The old store was slow on mobile and the brand looked like every other gear shop.",
    approach:
      "We gave Summit a rugged, confident identity and a custom Shopify store organized around trips and activities, not just product categories.",
    deliverables: [
      "Brand refresh",
      "Visual identity",
      "Custom Shopify theme",
      "Product photography direction",
    ],
    outcomes: [
      { value: "2x", label: "Faster mobile load time" },
      { value: "28%", label: "More checkouts completed" },
      { value: "5 weeks", label: "From kickoff to launch" },
    ],
    liveUrl: null,
  },
  {
    slug: "lakeside-dental",
    name: "Lakeside Dental",
    industry: "Healthcare",
    summary: "Modern website with online booking, improving patient engagement.",
    tags: ["Web design", "Development"],
    image: images.project3,
    before: images.project6,
    after: images.project3,
    challenge:
      "Patients could only book by phone during office hours, and the site didn't explain services clearly or feel welcoming to nervous patients.",
    approach:
      "We designed a calm, reassuring site with plain-language service pages and integrated online booking, so patients can book any time.",
    deliverables: [
      "UX and sitemap",
      "Website design",
      "Online booking integration",
      "Technical SEO",
    ],
    outcomes: [
      { value: "45%", label: "Of bookings now made online" },
      { value: "60%", label: "Fewer booking calls" },
      { value: "4 weeks", label: "From kickoff to launch" },
    ],
    liveUrl: null,
  },
  {
    slug: "harbor-law",
    name: "Harbor Law",
    industry: "Legal services",
    summary: "Professional brand identity and responsive site for legal firm.",
    tags: ["Branding", "Web design", "Development"],
    image: images.project4,
    before: images.project2,
    after: images.project4,
    challenge:
      "Harbor Law's materials felt cold and generic. Prospective clients couldn't tell which practice areas they covered or who they'd be working with.",
    approach:
      "We built a trustworthy, approachable identity and a site that leads with practice areas and introduces the lawyers by name.",
    deliverables: [
      "Brand identity",
      "Stationery system",
      "Responsive website",
      "Content integration",
    ],
    outcomes: [
      { value: "35%", label: "More consultation requests" },
      { value: "2x", label: "Longer time on site" },
      { value: "6 weeks", label: "From kickoff to launch" },
    ],
    liveUrl: null,
  },
  {
    slug: "greenleaf-organics",
    name: "Greenleaf Organics",
    industry: "Food and grocery",
    summary: "E-commerce platform with subscription model for organic produce.",
    tags: ["Web design", "Development"],
    image: images.project5,
    before: images.project3,
    after: images.project5,
    challenge:
      "Greenleaf's weekly produce boxes were managed by email and spreadsheets, which capped how many customers they could serve.",
    approach:
      "We designed and built a subscription storefront where customers choose, pause and customize their boxes, with simple tools for the team behind it.",
    deliverables: [
      "E-commerce design",
      "Subscription setup",
      "Customer account area",
      "Ongoing maintenance",
    ],
    outcomes: [
      { value: "3x", label: "Active subscribers" },
      { value: "10 hrs", label: "Admin time saved each week" },
      { value: "6 weeks", label: "From kickoff to launch" },
    ],
    liveUrl: null,
  },
  {
    slug: "city-bakery",
    name: "City Bakery",
    industry: "Bakery and café",
    summary: "Warm, inviting brand and website that tells their story.",
    tags: ["Branding", "Web design"],
    image: images.project6,
    before: images.project1,
    after: images.project6,
    challenge:
      "City Bakery had three decades of history but no brand to show it. Their site was a single page with a phone number.",
    approach:
      "We told their family story through a warm identity and a site with menus, custom cake orders and catering enquiries.",
    deliverables: [
      "Brand story",
      "Logo and identity",
      "Menu design",
      "Website",
    ],
    outcomes: [
      { value: "50%", label: "More custom cake orders" },
      { value: "4 weeks", label: "From kickoff to launch" },
      { value: "1 place", label: "For menus, orders and catering" },
    ],
    liveUrl: null,
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

/** The project after `slug`, wrapping to the first. */
export function getNextProject(slug) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
