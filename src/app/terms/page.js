import Link from "next/link";

import { ArticleBody, CtaSplit, PageHero, Section } from "@/components/sections";
import { formatDate, headingId } from "@/content/insights";
import { LAUNCH_MODE } from "@/components/layout/site-config";
import { terms, termsIntro, termsUpdated } from "@/content/terms";

export const metadata = {
  title: "Terms and conditions",
  description:
    "Plain-language terms for Hayes & Hare early access projects: what the $300 website includes, what you provide, payment, timeline and revisions.",
};

const sections = terms.filter((b) => b.type === "h2");

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and conditions"
        description={termsIntro}
        meta={
          <>
            Last updated <time dateTime={termsUpdated}>{formatDate(termsUpdated)}</time>
          </>
        }
      />

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[15rem_1fr] lg:gap-20">
          <nav aria-label="On this page" className="lg:sticky lg:top-6 lg:self-start">
            <p className="mb-3 font-semibold md:mb-4">On this page</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:grid lg:gap-3">
              {sections.map((s) => (
                <li key={s.text}>
                  <Link
                    href={`#${headingId(s.text)}`}
                    className="text-small underline-offset-4 hover:underline"
                  >
                    {s.text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="w-full max-w-lg">
            <ArticleBody blocks={terms} />
          </article>
        </div>
      </Section>

      <Section>
        <CtaSplit
          title={LAUNCH_MODE ? "Ready to book?" : "Questions before you book?"}
          description="Secure your spot for $300. Pay just a $150 deposit today to lock in your date—the remaining $150 isn't due until we're finished!"
          descriptionClassName="text-regular"
          actions={[
            { label: "Book early access", href: "/start", variant: "gilt" },
            // No contact page during the launch; the booking form is the way in.
            ...(LAUNCH_MODE ? [] : [{ label: "Contact us", href: "/contact", variant: "secondary" }]),
          ]}
        />
      </Section>
    </>
  );
}
