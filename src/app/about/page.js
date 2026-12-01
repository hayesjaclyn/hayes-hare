import {
  CardGrid,
  CtaSplit,
  FeatureSplit,
  ImageBand,
  PageHero,
  Section,
  SectionHeader,
} from "@/components/sections";
import { careers, philosophy, story, team } from "@/content/about";
import { images } from "@/content/images";

export const metadata = {
  title: "About",
  description:
    "Hayes & Hare is a full-service branding and web studio: strategy, identity, design and development under one roof.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="We build brands that work"
        description="Hayes & Hare is a small branding and web studio. We take your core vision and shape it into a brand and website that attract, engage and convert the right audience."
        actions={[
          { label: "Start a project", href: "/start" },
          { label: "See our work", href: "/work", variant: "secondary" },
        ]}
        image={images.pairing}
      />

      <Section>
        <FeatureSplit
          eyebrow={story.eyebrow}
          title={story.title}
          body={story.body}
          image={story.image}
          imagePosition="right"
          actions={[{ label: "Our services", href: "/services", variant: "link" }]}
        />
      </Section>

      <ImageBand
        id="philosophy"
        eyebrow={philosophy.eyebrow}
        title={philosophy.title}
        description={philosophy.description}
        points={philosophy.points}
        image={philosophy.image}
        actions={[
          { label: "How we work", href: "/services#process", variant: "secondary-alt" },
        ]}
      />

      <Section id="team" scheme="scheme-2">
        <SectionHeader
          eyebrow="Team"
          title="The people behind the work"
          description="A small team, so you always know who's working on your brand."
        />
        <CardGrid
          columns={3}
          items={team.map((person) => ({
            eyebrow: person.role,
            title: person.name,
            body: person.body,
            image: person.image,
            imageShape: "square",
          }))}
        />
      </Section>

      <Section id="careers">
        <CtaSplit
          eyebrow={careers.eyebrow}
          title={careers.title}
          description={careers.description}
          actions={[{ label: "Get in touch", href: "/contact", variant: "secondary" }]}
        />
      </Section>

      <Section>
        <CtaSplit
          title="Ready to build something solid?"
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
