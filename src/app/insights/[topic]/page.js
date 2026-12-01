import { notFound } from "next/navigation";

import { insightTopics } from "@/components/layout/site-config";
import { CardGrid, CtaSplit, PageHero, Section } from "@/components/sections";
import { TopicNav } from "@/components/sections/topic-nav";
import { articlesInTopic, getTopic, toCard } from "@/content/insights";

// Topics come from insightTopics in site-config; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return insightTopics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }) {
  const { topic } = await params;
  const t = getTopic(topic);
  return t ? { title: `${t.label} insights`, description: t.description } : {};
}

const serviceAnchor = {
  "brand-strategy": "/services#brand-strategy",
  "web-design": "/services#web-design",
  seo: "/services#seo-and-maintenance",
};

export default async function InsightTopicPage({ params }) {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) notFound();
  const list = articlesInTopic(topic);

  return (
    <>
      <PageHero eyebrow="Insights" title={t.label} description={t.description} />

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <TopicNav current={topic} />
        {list.length ? (
          <CardGrid columns={3} items={list.map(toCard)} />
        ) : (
          <p className="text-center text-medium">
            New articles on {t.label.toLowerCase()} are on the way.
          </p>
        )}
      </Section>

      <Section>
        <CtaSplit
          title={`Need help with ${t.label === "SEO" ? "SEO" : t.label.toLowerCase()}?`}
          description="Tell us where you are and where you want to be. We'll recommend the right next step."
          actions={[
            { label: "Start a project", href: "/start" },
            { label: "How we help", href: serviceAnchor[topic] ?? "/services", variant: "secondary" },
          ]}
        />
      </Section>
    </>
  );
}
