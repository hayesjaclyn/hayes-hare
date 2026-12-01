import Link from "next/link";

import { CtaSplit, FaqList, PageHero, Section } from "@/components/sections";
import { faqGroups } from "@/content/faqs";

export const metadata = {
  title: "FAQs",
  description:
    "Answers on Hayes & Hare pricing, timelines, revisions, how projects kick off and what happens after launch.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions, answered"
        description="Straight answers about pricing, timelines, revisions and how a project kicks off."
      />

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[15rem_1fr] lg:gap-20">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-6 lg:self-start">
            <p className="mb-3 font-semibold md:mb-4">Jump to</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:grid lg:gap-3">
              {faqGroups.map((group) => (
                <li key={group.id}>
                  <Link href={`#${group.id}`} className="text-small underline-offset-4 hover:underline">
                    {group.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <FaqList groups={faqGroups} />
        </div>
      </Section>

      <Section>
        <CtaSplit
          title="Still have questions?"
          description="Reach out and we'll get back to you within one business day."
          actions={[
            { label: "Contact us", href: "/contact", variant: "secondary" },
            { label: "Start a project", href: "/start" },
          ]}
        />
      </Section>
    </>
  );
}
