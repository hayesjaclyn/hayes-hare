import { images } from "./images";

export const story = {
  eyebrow: "Our story",
  title: "Small studio, full service",
  body: [
    "Hayes & Hare started with a simple frustration: small businesses were being handed a logo from one place, a website from another and SEO from a third, and none of it fit together.",
    "So we do it all under one roof. Strategy, identity, design, development and support, built as one system by one team, so your brand looks and sounds the same everywhere it shows up.",
  ],
  image: images.conversation,
};

export const philosophy = {
  eyebrow: "Philosophy",
  title: "Quiet, solid work that gets noticed",
  description:
    "We'd rather build something that works for years than something that trends for a month.",
  points: [
    {
      title: "Strategy before style",
      body: "Every design decision traces back to who you serve and what you need them to do.",
    },
    {
      title: "Built as one system",
      body: "Brand and website share one design system, so everything stays consistent as you grow.",
    },
  ],
  image: images.plants,
};

/**
 * PLACEHOLDER TEAM: replace names, roles, bios and photos with the real
 * people behind Hayes & Hare before launch.
 */
export const team = [
  {
    name: "Jordan Hayes",
    role: "Founder & creative director",
    body: "Leads brand strategy and identity, and keeps every project tied to your goals.",
    image: images.portrait3,
  },
  {
    name: "Sam Okafor",
    role: "Web designer",
    body: "Designs the user flows, page layouts and design systems behind every site.",
    image: images.portrait1,
  },
  {
    name: "Alex Moreau",
    role: "Developer",
    body: "Builds fast, accessible websites and handles technical SEO and maintenance.",
    image: images.portrait2,
  },
];

export const careers = {
  eyebrow: "Careers",
  title: "Want to work with us?",
  description:
    "We're not hiring full-time right now, but we're always glad to meet freelance designers, developers and writers. Send us a short note and a link to your work.",
};
