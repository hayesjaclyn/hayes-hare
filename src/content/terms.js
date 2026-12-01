/**
 * Terms and conditions for /terms. Rendered with ArticleBody blocks
 * (p, h2, ul, note). Headings become anchors for the "On this page" list.
 *
 * DRAFT, NOT LEGAL ADVICE. Have these reviewed before relying on them.
 * Items marked CONFIRM are sensible defaults the owner hasn't decided yet:
 * revision rounds, deposit/cancellation policy, currency and tax, governing law.
 *
 * Keep the offer figures in step with src/content/services.js (earlyAccess)
 * and the standard offer wording in CLAUDE.md §8.
 */
export const termsUpdated = "2026-12-01";

export const termsIntro =
  "These terms apply to every Hayes & Hare early access project. They're written in plain language so you know exactly what you're getting, what we need from you, and how payment works. By booking a project or ticking the box on our booking form, you agree to them.";

export const terms = [
  { type: "h2", text: "The early access package" },
  {
    type: "p",
    text: "Early access is $300 for a custom-designed website of up to 8 pages, for example Home, About, Services, Contact, FAQ and Gallery. It includes:",
  },
  {
    type: "ul",
    items: [
      "Design and build of up to 8 pages, in your brand's look and feel",
      "A layout that works on phones, tablets and desktops",
      "An easy way for you to update your text and photos",
      "Launch support: we help put your site live on your hosting",
    ],
  },
  {
    type: "p",
    text: "Extra pages, online stores, booking systems, logo design, copywriting and photography aren't part of the package. We're happy to quote for any of them separately.",
  },

  { type: "h2", text: "What you provide" },
  {
    type: "note",
    title: "You supply the content. We design and build the site.",
    text: "Your $300 website is built from materials you provide. Having them ready before we start is what keeps an affordable project on schedule, instead of stretching into weeks of waiting for files.",
  },
  {
    type: "ul",
    items: [
      "Text: the wording for every page, in final or near-final form.",
      "Logos and photos: your logo files and any images you want used, which you own or have permission to use.",
      "Domain and hosting: your website address and a hosting account. If you don't have them yet, we can help you set them up, but their costs are paid by you directly or billed to you separately.",
    ],
  },
  {
    type: "p",
    text: "After you book, we'll send a short checklist. Your build date is confirmed once we have everything on it. If materials arrive late or incomplete, your project moves to the next available slot rather than sitting half-built.",
  },
  {
    type: "p",
    text: "If you'd rather we write your copy, source photos or design a logo, we can quote for that as a separate service.",
  },

  { type: "h2", text: "Payment" },
  {
    type: "p",
    text: "The package is $300 in total. Pay just a $150 deposit to lock in your date. The remaining $150 isn't due until we're finished, before your site goes live.",
  },
  // CONFIRM: currency and tax wording.
  { type: "p", text: "Prices are in Canadian dollars. Applicable sales taxes are added where required." },
  {
    type: "p",
    text: "Third-party costs are separate and paid by you: your domain, hosting, and any premium fonts, stock photos or paid plugins you choose.",
  },

  { type: "h2", text: "Timeline" },
  {
    type: "p",
    text: "Most projects take four to six weeks from the day we have all your materials. We'll ask for your feedback at set points along the way. Quick replies keep things moving; long gaps in feedback may push back your launch date.",
  },

  { type: "h2", text: "Revisions" },
  // CONFIRM: number of revision rounds.
  {
    type: "p",
    text: "Your package includes two rounds of changes on the page designs and one round of fixes once the site is built. Further changes, new pages or new features are quoted before we start on them.",
  },

  { type: "h2", text: "Ownership" },
  {
    type: "p",
    text: "You keep all rights to the text, logos and photos you provide. Once your project is paid in full, the finished website and its files are yours.",
  },
  {
    type: "p",
    text: "We may show your project in our portfolio. Just tell us if you'd rather we didn't.",
  },

  { type: "h2", text: "Cancellations" },
  // CONFIRM: deposit and cancellation policy.
  {
    type: "p",
    text: "Your $150 deposit reserves time in our schedule, so it's non-refundable once your date is booked. If you cancel after work has started, the deposit covers the work done so far. If we ever have to cancel for reasons on our side, we'll refund your deposit in full.",
  },

  { type: "h2", text: "After launch" },
  {
    type: "p",
    text: "Maintenance, updates and SEO after launch are optional and quoted separately, with no obligation to continue.",
  },
  {
    type: "p",
    text: "We aren't responsible for outages, changes or costs caused by your hosting provider, domain registrar or other third-party services.",
  },

  { type: "h2", text: "Limits of liability" },
  {
    type: "p",
    text: "We build every site with care, but we can't guarantee specific search rankings, traffic or sales. Our total liability for any project is limited to the amount you paid us for it.",
  },

  { type: "h2", text: "Governing law" },
  // CONFIRM: jurisdiction.
  {
    type: "p",
    text: "These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there.",
  },

  { type: "h2", text: "Changes to these terms" },
  {
    type: "p",
    text: "We may update these terms from time to time. The version that applies to your project is the one in place on the day you paid your deposit.",
  },
];
