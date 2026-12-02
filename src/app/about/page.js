import { CtaSplit, FeatureSplit, PageHero, PortraitCard, Section } from "@/components/sections";
import { FlyingSwallowIllustration } from "@/components/about/flying-swallow";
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
      <PageHero eyebrow={aboutMe.eyebrow} title={aboutMe.title} description={aboutMe.intro} />

      <Section>
        <FeatureSplit
          layout="wide"
          eyebrow={story.eyebrow}
          title={story.title}
          body={story.body}
          image={story.image}
          media={<FlyingSwallowIllustration />}
        />
      </Section>

      <Section id="beyond-the-studio" scheme="scheme-2">
        <PortraitCard
          eyebrow={life.eyebrow}
          title={life.title}
          body={life.description}
          image={life.image}
          imagePosition="right"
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
