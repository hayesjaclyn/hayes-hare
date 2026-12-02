import React from "react";

import { TagList } from "@/components/sections/project-grid";
import { Section, SectionHeader } from "@/components/sections/section";

/**
 * Inner-page hero: centred h1 header block, optional wide image below.
 * The page's only <h1>. `className` adjusts the section padding (About pulls it up).
 * The page's only <h1>. Uses the "Hero title" type role (text-h1).
 */
export function PageHero({ eyebrow, title, description, actions, tags, meta, image, children, className }) {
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
