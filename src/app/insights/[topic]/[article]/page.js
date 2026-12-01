import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArticleBody,
  CardGrid,
  CtaSplit,
  PageHero,
  Section,
  SectionHeader,
} from "@/components/sections";
import {
  articles,
  formatDate,
  getArticle,
  getTopic,
  readingTime,
  sortedArticles,
  toCard,
} from "@/content/insights";

// Only articles in src/content/insights.js exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ topic: a.topic, article: a.slug }));
}

export async function generateMetadata({ params }) {
  const { topic, article } = await params;
  const a = getArticle(topic, article);
  return a
    ? {
        title: a.title,
        description: a.excerpt,
        openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.date },
      }
    : {};
}

export default async function ArticlePage({ params }) {
  const { topic, article } = await params;
  const a = getArticle(topic, article);
  if (!a) notFound();
  const t = getTopic(a.topic);
  const more = sortedArticles().filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={t.label}
        title={a.title}
        description={a.excerpt}
        image={a.image}
        meta={
          <>
            <time dateTime={a.date}>{formatDate(a.date)}</time> · {readingTime(a)} min read
          </>
        }
      />

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <article className="mx-auto w-full max-w-lg">
          <ArticleBody blocks={a.body} />
          <p className="mt-12 border-t border-scheme-border pt-6 text-small md:mt-16">
            Filed under{" "}
            <Link href={`/insights/${t.slug}`} className="underline">
              {t.label}
            </Link>
            . Written by the Hayes & Hare studio.
          </p>
        </article>
      </Section>

      {more.length > 0 && (
        <Section>
          <SectionHeader eyebrow="Keep reading" title="More insights" />
          <CardGrid columns={3} items={more.map(toCard)} />
        </Section>
      )}

      <Section>
        <CtaSplit
          title="Ready to put this into practice?"
          description="Secure your spot for $300. Pay just a $150 deposit today to lock in your date—the remaining $150 isn't due until we're finished!"
          descriptionClassName="text-regular"
          actions={[
            { label: "Start a project", href: "/start" },
            { label: "All insights", href: "/insights", variant: "secondary" },
          ]}
        />
      </Section>
    </>
  );
}

