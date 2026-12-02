import { CtaSplit, PageHero, PortraitCard, Section } from "@/components/sections";
import { aboutMe } from "@/content/about";

export const metadata = {
  title: "About",
  description:
    "Meet Jaclyn, the Kingston, Ontario designer behind Hayes & Hare: warm, characterful branding and websites built to work hard for your business.",
};

export default function AboutPage() {
  const { story, life, closing } = aboutMe;
  return (
    <>
      <PageHero
        className="pt-6 pb-10 md:pt-10 md:pb-14 lg:pt-12 lg:pb-16"
        portrait={life.image}
        eyebrow={aboutMe.eyebrow} title={aboutMe.title} description={aboutMe.intro} />

      {/* Sits right under the header: drop the top padding so the gap is one
          section's worth, not two. */}
      <Section className="pt-0 md:pt-0 lg:pt-0">
        {/* Text only for now: the owner took the hare illustration off this
            page (Dec 2026). story.image is still set if it comes back. */}
        <PortraitCard eyebrow={story.eyebrow} title={story.title} body={story.body} />
      </Section>

      <Section id="beyond-the-studio" scheme="scheme-2">
        <PortraitCard
          eyebrow={life.eyebrow}
          title={life.title}
          body={life.description}
        />
      </Section>

      <Section>
        <CtaSplit
          title={closing.title}
          description={closing.description}
          actions={[
            { label: "Get early access", href: "/start", variant: "gilt" },
            { label: "Read the terms", href: "/terms", variant: "secondary" },
          ]}
        />
      </Section>
    </>
  );
}
