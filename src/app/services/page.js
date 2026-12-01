import Link from "next/link";

import {
  Actions,
  CardGrid,
  CheckList,
  CtaSplit,
  FeatureSplit,
  PageHero,
  Section,
  SectionHeader,
} from "@/components/sections";
import { Card } from "@/components/ui/card";
import { earlyAccess, processSteps, services } from "@/content/services";

export const metadata = {
  title: "Services",
  description:
    "Brand strategy, visual identity, UX/UI design, custom web development, SEO and maintenance, under one roof.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your brand needs, under one roof"
        description="Strategy, identity, design, development and support, built as one system by one team. Pick what you need, or let us take it from first conversation to launch and beyond."
        actions={[
          { label: "Start a project", href: "/start" },
          { label: "See packages", href: "#packages", variant: "secondary" },
        ]}
      />

      <Section>
        <div className="grid gap-8 md:gap-12">
          {services.map((service, i) => (
            <FeatureSplit
              key={service.id}
              id={service.id}
              eyebrow={service.eyebrow}
              title={service.title}
              body={service.body}
              list={service.deliverables}
              image={service.image}
              layout={service.layout}
              imagePosition={i % 2 ? "right" : "left"}
            />
          ))}
        </div>
      </Section>

      <Section id="process" scheme="scheme-2">
        <SectionHeader
          eyebrow="Process"
          title="How we build your brand"
          description="A clear path from first conversation to launch and beyond. You'll always know what's happening and what we need from you."
        />
        <CardGrid columns={5} items={processSteps} />
      </Section>

      <Section id="packages">
        <SectionHeader
          eyebrow="Packages"
          title="Simple, upfront pricing"
          description="Early access spots are limited before our official launch."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <Card className="flex flex-col p-6 md:p-8">
            <p className="mb-2 text-small font-semibold">Early access</p>
            <h3 className="mb-2 text-h5 font-bold">Website, up to 8 pages</h3>
            <p className="mb-5 font-heading text-h2 md:mb-6">{earlyAccess.price}</p>
            <p className="mb-6 md:mb-8">{earlyAccess.summary}</p>
            <CheckList items={earlyAccess.includes} />
            <p className="mt-6 text-small md:mt-8">
              {earlyAccess.clientProvides}{" "}
              <Link href="/terms#what-you-provide" className="underline">
                See what you provide
              </Link>
            </p>
            <Actions
              className="mt-auto pt-6 md:pt-8"
              actions={[{ label: "Book your spot", href: "/start", variant: "gilt" }]}
            />
          </Card>
          <Card className="flex flex-col p-6 md:p-8">
            <p className="mb-2 text-small font-semibold">After launch</p>
            <h3 className="mb-2 text-h5 font-bold">Ongoing care</h3>
            <p className="mb-5 font-heading text-h2 md:mb-6">Quoted</p>
            <p className="mb-6 md:mb-8">
              Priced on what your site needs. We'll recommend a plan before
              launch, with no obligation to continue.
            </p>
            <CheckList
              items={[
                "Technical SEO",
                "Content updates and integration",
                "Updates, backups and monitoring",
                "Monthly check-ins",
              ]}
            />
            <Actions
              className="mt-auto pt-6 md:pt-8"
              actions={[{ label: "Ask about care plans", href: "/contact", variant: "secondary" }]}
            />
          </Card>
        </div>
      </Section>

      <Section>
        <CtaSplit
          title="Not sure what you need?"
          description="Tell us where you are and where you want to be. We'll recommend the right mix, and answer the common questions up front."
          actions={[
            { label: "Start a project", href: "/start" },
            { label: "Read the FAQs", href: "/faq", variant: "secondary" },
          ]}
        />
      </Section>
    </>
  );
}
