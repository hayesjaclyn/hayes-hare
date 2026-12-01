import Link from "next/link";

import { LAUNCH_MODE, contactDetails } from "@/components/layout/site-config";
import { ProjectForm } from "@/components/forms/project-form";
import {
  CheckList,
  FaqList,
  PageHero,
  Section,
  SectionHeader,
} from "@/components/sections";
import { Card } from "@/components/ui/card";
import { faqGroups } from "@/content/faqs";
import { earlyAccess } from "@/content/services";

export const metadata = {
  title: "Start a project",
  description:
    "Secure your Hayes & Hare early access spot: a custom website of up to 8 pages for $300. Just a $150 deposit locks in your date.",
};

const nextSteps = [
  { title: "We review your project", body: `We reply within ${contactDetails.responseTime} to confirm fit and timing.` },
  { title: "You pay your deposit", body: "Pay just a $150 deposit to lock in your date. The remaining $150 isn't due until we're finished." },
  { title: "You send your materials", body: "Your text, logos and photos, using our short checklist. Your build date is confirmed once we have them." },
  { title: "We design and build", body: "Most sites are ready in four to six weeks, with your feedback at set points." },
];

const pricingFaqs = faqGroups.filter((g) => g.id === "pricing");

export default function StartPage() {
  return (
    <>
      <PageHero
        eyebrow="Start a project"
        title="Book early access"
        description="Secure your spot for $300: a custom website of up to 8 pages. Pay just a $150 deposit today to lock in your date—the remaining $150 isn't due until we're finished. Spots are limited before our official launch."
      />

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_25rem] lg:gap-20">
          <div className="w-full max-w-lg">
            <h2 className="mb-5 text-h3 font-bold md:mb-6">Your project</h2>
            <ProjectForm responseTime={contactDetails.responseTime} />
          </div>
          <div className="grid content-start gap-6 md:gap-8">
            <Card className="p-6 md:p-8">
              <p className="mb-2 text-small font-semibold">Early access</p>
              <p className="mb-5 font-heading text-h2 md:mb-6">{earlyAccess.price}</p>
              <p className="mb-6 md:mb-8">{earlyAccess.summary}</p>
              <CheckList items={earlyAccess.includes} />
              <p className="mt-6 text-small md:mt-8">
                {earlyAccess.clientProvides}{" "}
                <Link href="/terms#what-you-provide" className="underline">
                  Details
                </Link>
              </p>
            </Card>
            <Card className="p-6 md:p-8">
              <h2 className="mb-5 text-h5 font-bold md:mb-6">What happens next</h2>
              <ol className="grid gap-5">
                {nextSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="font-heading text-h5" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="mb-1 font-semibold">{step.title}</p>
                      <p className="text-small">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          align="start"
          eyebrow="Pricing"
          title="Questions about payment?"
          description={
            LAUNCH_MODE
              ? "The short answers are below. The full details are in our terms and conditions."
              : "The short answers are below. Everything else is on the FAQ page."
          }
          actions={[
            LAUNCH_MODE
              ? { label: "Read the terms", href: "/terms", variant: "secondary" }
              : { label: "All FAQs", href: "/faq", variant: "secondary" },
          ]}
        />
        <FaqList groups={pricingFaqs} />
      </Section>
    </>
  );
}
