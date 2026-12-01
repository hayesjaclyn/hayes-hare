import Link from "next/link";
import { ChevronRight } from "relume-icons";

import {
  BeforeAfter,
  CtaSplit,
  PageHero,
  ProjectGrid,
  Section,
  SectionHeader,
  StatGrid,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";

export const metadata = {
  title: "Work",
  description:
    "Case studies, before-and-after branding and live websites from Hayes & Hare client projects.",
};

const featured = projects[0];

// One headline result per project for the Client results section.
const headlineResults = projects.slice(0, 4).map((p) => ({
  value: p.outcomes[0].value,
  label: `${p.outcomes[0].label}, ${p.name}`,
}));

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Selected projects"
        description="Real results for real clients. See how we've turned a core vision into a brand and website that works, from strategy and identity through to launch."
        actions={[
          { label: "Start a project", href: "/start" },
          { label: "Our services", href: "/services", variant: "secondary" },
        ]}
      />

      <Section id="case-studies">
        <SectionHeader
          eyebrow="Case studies"
          title="Brands we've built"
          description="Each project breaks down the challenge, our approach, what we delivered and what changed."
        />
        <ProjectGrid projects={projects} />
      </Section>

      <Section id="before-and-after">
        <SectionHeader
          eyebrow="Before & after"
          title={`${featured.name}, transformed`}
          description={featured.approach}
          actions={[
            { label: "Read the case study", href: `/work/${featured.slug}`, variant: "secondary" },
          ]}
        />
        <BeforeAfter name={featured.name} before={featured.before} after={featured.after} />
      </Section>

      <Section id="client-results" scheme="scheme-2">
        <SectionHeader
          eyebrow="Client results"
          title="What changed for our clients"
          description="We measure success by what happens after launch."
        />
        <StatGrid stats={headlineResults} columns={4} />
      </Section>

      <Section id="live-sites">
        <SectionHeader
          align="start"
          eyebrow="Live sites"
          title="See them in the wild"
          description="Visit the live sites, or read how we built each one."
        />
        <ul>
          {projects.map((project) => (
            <li
              key={project.slug}
              className="flex flex-col gap-3 border-b border-scheme-border py-5 first:border-t sm:flex-row sm:items-center sm:justify-between md:py-6"
            >
              <div>
                <h3 className="text-h6 font-bold">{project.name}</h3>
                <p className="text-small">{project.industry}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {project.liveUrl ? (
                  <Button asChild variant="link" size="link" iconRight={<ChevronRight className="text-scheme-text" />}>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Visit site<span className="sr-only"> for {project.name} (opens in a new tab)</span>
                    </a>
                  </Button>
                ) : (
                  <span className="text-small">Link coming soon</span>
                )}
                <Button asChild variant="link" size="link" iconRight={<ChevronRight className="text-scheme-text" />}>
                  <Link href={`/work/${project.slug}`}>
                    Case study<span className="sr-only">: {project.name}</span>
                  </Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <CtaSplit
          title="Your brand could be next"
          description="Secure your spot for $300. Pay just a $150 deposit today to lock in your date—the remaining $150 isn't due until we're finished!"
          descriptionClassName="text-regular"
          actions={[
            { label: "Start a project", href: "/start" },
            { label: "Read the FAQs", href: "/faq", variant: "secondary" },
          ]}
        />
      </Section>
    </>
  );
}
