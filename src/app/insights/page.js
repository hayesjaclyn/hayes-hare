import { CardGrid, CtaSplit, PageHero, Section } from "@/components/sections";
import { TopicNav } from "@/components/sections/topic-nav";
import { sortedArticles, toCard } from "@/content/insights";

export const metadata = {
  title: "Insights",
  description:
    "Practical brand strategy, web design and SEO advice for small businesses, from the Hayes & Hare studio.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Insights & journal"
        description="Practical advice on brand strategy, web design and SEO for small businesses. No jargon, just what we've learned building brands that work."
      />

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <TopicNav current="all" />
        <CardGrid columns={3} items={sortedArticles().map(toCard)} />
      </Section>

      <Section>
        <CtaSplit
          title="Want this done for you?"
          description="We handle strategy, design, development and SEO under one roof. Pay just a $150 deposit today to lock in your date—the remaining $150 isn't due until we're finished!"
          actions={[
            { label: "Start a project", href: "/start" },
            { label: "Our services", href: "/services", variant: "secondary" },
          ]}
        />
      </Section>
    </>
  );
}
