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

/**
 * About me (owner's own words, Dec 2026). Used by /about.
 * Keep personal details exactly as Jaclyn wrote them; ask before changing.
 */
export const aboutMe = {
  eyebrow: "About me",
  title: "Hi, I'm Jaclyn",
  intro: "The designer, maker, and creative force behind Hayes & Hare.",
  story: {
    eyebrow: "The studio",
    title: "A clear vision, a warm brand",
    body: [
      "Based in Kingston, Ontario, I'm a formally trained web and graphic designer (Sessions College) with a deep love for turning a clear vision into a warm, market-ready brand. I chose the hare for my studio name because of its charm, personality, and quick energy—a natural fit for a lifelong go-getter.",
      "My path to design hasn't been strictly linear, and I wouldn't trade it for the world. Alongside freelance web and graphic design, my background spans fast-paced logistics, team leadership, and early mornings baking in busy kitchens. That mix of hands-on grit and creative craft shapes everything I build: websites that aren't just thoughtfully illustrated and full of character, but organized, reliable, and built to work hard for your business.",
    ],
    image: images.identity,
  },
  life: {
    eyebrow: "Beyond the studio",
    title: "Joy in the everyday",
    image: images.jaclynMacy,
    description:
      "When I'm not designing or streamlining digital spaces, you'll find me embracing life to the fullest. I'm a proud mom to four grown kids, a dog lover (usually accompanied by my fluffy white sidekick, Macy), and someone who genuinely finds joy in the everyday—whether that's baking from scratch, cooking for a crowd, tidying a space until it shines, or hosting the people I love.",
  },
  closing: {
    title: "Let's build something wonderful together",
    description:
      "At Hayes & Hare, I bring that same warmth, hospitality, and go-getter dedication to every client project.",
  },
};
