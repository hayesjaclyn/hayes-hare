import { insightTopics } from "@/components/layout/site-config";
import { images } from "./images";

/**
 * Insights articles. Each lives at /insights/<topic>/<slug>.
 *
 * Body blocks:
 *   { type: "p", text }            paragraph
 *   { type: "h2", text }           section heading (gets an anchor id)
 *   { type: "ul" | "ol", items }   list
 *   { type: "note", title, text }  highlighted takeaway
 *
 * `date` is the publish date (YYYY-MM-DD). Set it when you actually publish.
 */
export const articles = [
  {
    slug: "five-questions-before-you-design-a-logo",
    topic: "brand-strategy",
    title: "Five questions to answer before you design a logo",
    excerpt:
      "A logo can't fix a brand that doesn't know what it stands for. Answer these first and every design decision gets easier.",
    date: "2026-11-10",
    image: images.workshop,
    body: [
      { type: "p", text: "Most small businesses start their brand with a logo. It's the most visible piece, so it feels like the right place to begin. But a logo is a summary, and you can't summarize something you haven't defined yet." },
      { type: "p", text: "Before we open a design file on any project, we work through five questions with our clients. They take an afternoon, not a month, and they make every decision after them faster and easier to agree on." },
      { type: "h2", text: "1. Who, exactly, are you for?" },
      { type: "p", text: "\"Everyone\" is not an audience. A bakery that serves office workers grabbing breakfast needs a different brand from one that makes custom wedding cakes, even if they bake the same bread." },
      { type: "p", text: "Write down the one or two kinds of customer you most want more of. Describe them as people: what they care about, what they're short on, and what makes them hesitate before buying." },
      { type: "h2", text: "2. What problem do you solve for them?" },
      { type: "p", text: "Customers don't buy a service, they buy a result. A dental clinic isn't selling cleanings, it's selling confidence and a visit that doesn't feel stressful. Name the result in the customer's words, not your industry's." },
      { type: "h2", text: "3. Why you, and not the alternative?" },
      { type: "p", text: "Your alternative isn't only your direct competitor. It's also doing nothing, doing it themselves, or choosing a bigger, cheaper option. Be honest about what you do better, and what you don't try to do at all." },
      { type: "note", title: "A quick test", text: "If a competitor could put your answer on their website without changing a word, it isn't a difference yet. Keep going until it's specific to you." },
      { type: "h2", text: "4. How should you sound?" },
      { type: "p", text: "Pick three words for your personality, and three words you never want to be. \"Warm, practical, confident\" and \"never stuffy, never pushy, never cute\" gives a designer and a writer far more to work with than \"professional\"." },
      { type: "h2", text: "5. What should people do next?" },
      { type: "p", text: "Every brand needs a primary action: book a call, place an order, visit the shop. When you know what it is, your website, your social posts and even your business cards can all point the same way." },
      { type: "h2", text: "Then design the logo" },
      { type: "p", text: "With these answers in hand, a logo stops being a matter of taste. You can hold every option up against the brief and ask: does this feel like it's for our customer, does it sound like us, does it set us apart? The right answer is usually much clearer than you'd expect." },
      { type: "ul", items: [
        "Write each answer in a sentence or two, in plain language.",
        "Share them with your team or a customer you trust and see if they agree.",
        "Keep the page. It becomes the brief for your logo, website and copy.",
      ] },
    ],
  },
  {
    slug: "what-your-homepage-needs-to-do-in-five-seconds",
    topic: "web-design",
    title: "What your homepage needs to do in the first five seconds",
    excerpt:
      "Visitors decide fast whether they're in the right place. Here's what has to be clear before they scroll.",
    date: "2026-11-20",
    image: images.desk,
    body: [
      { type: "p", text: "When someone lands on your homepage, they're asking three quick questions: what is this, is it for me, and what do I do next? If the top of the page doesn't answer all three, many of them leave before they ever scroll." },
      { type: "p", text: "That first screen is the most valuable space on your site. Here's how we decide what goes there." },
      { type: "h2", text: "Say what you do, plainly" },
      { type: "p", text: "Your headline should tell a stranger what you offer. Clever lines and taglines have their place, but not at the expense of clarity. \"Custom cakes and catering in Kingston\" will outperform \"Baking happiness since 1994\" for someone who's never heard of you." },
      { type: "h2", text: "Show who it's for" },
      { type: "p", text: "A short supporting line can do a lot of work: who you help, where you are, or what makes you different. It helps the right visitors feel seen, and helps the wrong ones move on quickly, which is good for both of you." },
      { type: "h2", text: "Give one clear next step" },
      { type: "p", text: "Pick the single most important action and make it the obvious button. You can offer a secondary option, like \"See our work\", but avoid a row of equal choices. When everything is highlighted, nothing is." },
      { type: "note", title: "Rule of thumb", text: "One primary button above the fold. If you're torn between two actions, ask which one actually brings in revenue." },
      { type: "h2", text: "Back it up just below" },
      { type: "p", text: "Once you have their attention, proof keeps it: a few recognizable clients, a short testimonial, real photos of your work or space. Put it right after the first screen so the people who scroll are rewarded straight away." },
      { type: "h2", text: "Make it work on a phone first" },
      { type: "p", text: "For many small businesses, most visitors arrive on a phone. Check that your headline fits without tiny text, your button is easy to tap, and nothing important hides behind a menu. Then check it again on a slow connection." },
      { type: "h2", text: "A five-second checklist" },
      { type: "ol", items: [
        "Can a stranger tell what you do from the headline alone?",
        "Is it clear who you serve and where?",
        "Is there one obvious button, and does it go somewhere useful?",
        "Is there proof within one scroll?",
        "Does all of this hold up on a phone?",
      ] },
      { type: "p", text: "If you can answer yes to all five, your homepage is doing its most important job. Everything else on the page is there to build on it." },
    ],
  },
  {
    slug: "technical-seo-basics-for-small-business-websites",
    topic: "seo",
    title: "Technical SEO basics every small business site should have",
    excerpt:
      "You don't need to be an SEO expert to get the foundations right. These are the checks we run on every site we launch.",
    date: "2026-12-01",
    image: images.plants,
    body: [
      { type: "p", text: "SEO can feel like a black box. But a lot of what helps search engines understand your site is straightforward housekeeping, and it's the same work that makes your site better for visitors." },
      { type: "p", text: "These are the technical basics we set up on every site before launch. None of them guarantee rankings on their own, but skipping them makes everything else harder." },
      { type: "h2", text: "Give every page a clear title and description" },
      { type: "p", text: "The page title is often what shows as the blue link in search results, and the meta description is often the snippet below it. Write a unique title for each page that says what it's about, ideally with your location if you serve a local area, and a description that gives people a reason to click." },
      { type: "h2", text: "Use headings properly" },
      { type: "p", text: "Each page should have one main heading that matches what the page is about, with smaller headings organizing the sections below it. It helps search engines and screen readers understand your content, and it makes pages easier to skim." },
      { type: "h2", text: "Describe your images" },
      { type: "p", text: "Alt text describes an image for people who can't see it, and gives search engines context. Describe what's actually in the photo in a short sentence. Skip it only for purely decorative images." },
      { type: "h2", text: "Make it fast and mobile-friendly" },
      { type: "p", text: "Slow pages frustrate visitors, and search engines take page experience into account. Compress your images, avoid heavy plugins you don't need, and test your pages on a phone. Google's free PageSpeed Insights tool is a good place to start." },
      { type: "note", title: "Biggest quick win", text: "Oversized images are the most common reason small business sites load slowly. Resize photos to the size they're actually shown before uploading them." },
      { type: "h2", text: "Help search engines find your pages" },
      { type: "ul", items: [
        "Make sure your site uses HTTPS.",
        "Publish an XML sitemap listing your important pages.",
        "Verify your site in Google Search Console and submit the sitemap.",
        "Fix broken links and set up redirects when you change a page's address.",
      ] },
      { type: "h2", text: "If you serve a local area, claim your listing" },
      { type: "p", text: "For local businesses, your Google Business Profile often matters as much as your website. Claim it, keep your hours, address and phone number accurate, and make sure they match what's on your site exactly." },
      { type: "h2", text: "Then keep it up" },
      { type: "p", text: "Technical SEO isn't a one-time task. Pages change, links break and new content needs titles and descriptions. A quick monthly check in Search Console will catch most problems before they cost you visitors." },
    ],
  },
];

const WORDS_PER_MINUTE = 220;

export function readingTime(article) {
  const words = article.body
    .flatMap((b) => [b.text, b.title, ...(b.items || [])])
    .filter(Boolean)
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const getTopic = (slug) => insightTopics.find((t) => t.slug === slug);

export const getArticle = (topic, slug) =>
  articles.find((a) => a.topic === topic && a.slug === slug);

/** Newest first. */
export const sortedArticles = () =>
  [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const articlesInTopic = (topic) =>
  sortedArticles().filter((a) => a.topic === topic);

export const articleHref = (a) => `/insights/${a.topic}/${a.slug}`;

/** Card data for CardGrid. */
export const toCard = (a) => ({
  eyebrow: `${getTopic(a.topic).label} · ${readingTime(a)} min read`,
  title: a.title,
  body: a.excerpt,
  image: a.image,
  action: { label: "Read article", href: articleHref(a) },
});

/** Slug for a heading, used as its anchor id. */
export const headingId = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
