import React from "react";

import { TagList } from "@/components/sections/project-grid";
import { Section, SectionHeader } from "@/components/sections/section";

/**
 * Inner-page hero: centred h1 header block, optional wide image below.
 * The page's only <h1>. `className` adjusts the section padding (About pulls it up).
 * `portrait` (an image) puts a round photo beside the title instead.
 * The page's only <h1>. Uses the "Hero title" type role (text-h1).
 */
export function PageHero({ eyebrow, title, description, actions, tags, meta, image, portrait, children, className }) {
  if (portrait) {
    // Personal page header (About me): round portrait beside the text from md
    // up, above it (centred) on phones. Same gold ring as PortraitCard.
    return (
      <Section className={className}>
        <div className="mx-auto flex max-w-xl flex-col items-center gap-8 md:flex-row md:gap-12 lg:gap-16">
          <img
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            fetchPriority="high"
            className="size-56 shrink-0 rounded-full object-cover ring-2 ring-gilt-dark ring-offset-4 ring-offset-scheme-background md:size-64 lg:size-72"
          />
          <SectionHeader
            as="h1"
            titleClassName="text-h1"
            eyebrow={eyebrow}
            title={title}
            description={description}
            actions={actions}
            className="mb-0 text-center md:text-left"
            align="start"
          />
        </div>
      </Section>
    );
  }
  return (
    <Section className={className}>
      <SectionHeader
        as="h1"
        titleClassName="text-h1"
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={actions}
        className={image || children ? "mb-12 md:mb-18 lg:mb-20" : "mb-0"}
      >
        {meta && <p className="mt-5 text-small md:mt-6">{meta}</p>}
        {tags && (
          <TagList tags={tags} className="mt-5 flex flex-wrap justify-center gap-2 md:mt-6" />
        )}
      </SectionHeader>
      {children}
      {image && (
        <img
          src={image.src}
          alt={image.alt}
          width={2000}
          height={1125}
          className="aspect-video w-full rounded-image object-cover"
        />
      )}
    </Section>
  );
}
