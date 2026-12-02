import React from "react";

import { Actions } from "@/components/sections/section";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * Text card with a round portrait (About me). The photo is a circle with a
 * thin gold ring that echoes the logo badge, so a personal photo sits in the
 * page at a modest size instead of filling half the card.
 * Use inside a <Section>. `imagePosition="right"` puts the portrait on the
 * right from md up; on phones it always sits above the text, centred.
 * Without `image` it's a text-only card, kept to a readable width.
 */
export function PortraitCard({ id, eyebrow, title, body, image, actions, imagePosition = "left" }) {
  const paragraphs = Array.isArray(body) ? body : [body];
  return (
    <Card
      id={id}
      className={cn(
        "flex scroll-mt-6 flex-col items-center gap-8 p-6 md:flex-row md:gap-12 md:p-8 lg:gap-16 lg:p-12",
        imagePosition === "right" && "md:flex-row-reverse",
        !image && "mx-auto max-w-xl",
      )}
    >
      {image && (
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className="size-64 shrink-0 rounded-full object-cover ring-2 ring-gilt-dark ring-offset-4 ring-offset-white md:size-72 lg:size-80"
      />
      )}
      <div className="w-full">
        {eyebrow && <p className="mb-3 font-semibold md:mb-4">{eyebrow}</p>}
        <h2 className="mb-5 text-h3 font-bold md:mb-6">{title}</h2>
        <div className="grid gap-4">
          {paragraphs.filter(Boolean).map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <Actions actions={actions} />
      </div>
    </Card>
  );
}
