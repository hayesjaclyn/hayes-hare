import { notFound } from "next/navigation";

import {
  BeforeAfter,
  CheckList,
  CtaSplit,
  PageHero,
  Section,
  SectionHeader,
  StatGrid,
} from "@/components/sections";
import { Card } from "@/components/ui/card";
import { getNextProject, getProject, projects } from "@/content/projects";

// Only projects in src/content/projects.js exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return project
    ? { title: `${project.name} case study`, description: project.summary }
    : {};
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  return (
    <>
      <PageHero
        eyebrow={`Case study · ${project.industry}`}
        title={project.name}
        description={project.summary}
        tags={project.tags}
        image={project.image}
      />

      <Section>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          <div className="grid gap-12">
            <div>
              <p className="mb-3 font-semibold md:mb-4">The challenge</p>
              <h2 className="mb-5 text-h3 font-bold md:mb-6">Where they started</h2>
              <p className="text-medium">{project.challenge}</p>
            </div>
            <div>
              <p className="mb-3 font-semibold md:mb-4">Our approach</p>
              <h2 className="mb-5 text-h3 font-bold md:mb-6">What we did</h2>
              <p className="text-medium">{project.approach}</p>
            </div>
          </div>
          <Card className="self-start p-6 md:p-8">
            <h2 className="mb-5 text-h5 font-bold md:mb-6">Deliverables</h2>
            <CheckList items={project.deliverables} />
          </Card>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Before & after" title="The transformation" />
        <BeforeAfter name={project.name} before={project.before} after={project.after} />
      </Section>

      <Section>
        <SectionHeader eyebrow="Outcomes" title="The results" />
        <StatGrid stats={project.outcomes} />
      </Section>

      <Section>
        <CtaSplit
          eyebrow="Next project"
          title={next.name}
          description={next.summary}
          actions={[
            { label: "View next case study", href: `/work/${next.slug}`, variant: "secondary" },
            { label: "Start your project", href: "/start" },
          ]}
        />
      </Section>
    </>
  );
}
