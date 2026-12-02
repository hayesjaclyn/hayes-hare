import React from "react";

import { Actions } from "@/components/sections/section";
import { CheckList } from "@/components/sections/check-list";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * Image + text card, from the homepage tabbed feature (layout-504).
 * Use inside a <Section>; stack several with `grid gap-8 md:gap-12`.
 * `id` makes the card an anchor target (e.g. /services#development).
 * layout="wide": for 16:9 illustrations that shouldn't be cropped. The image
 * runs full width at its own ratio, with the text in two columns below.
 * `media` (wide layout) replaces the image with any element, e.g. an animated
 * illustration that renders its own <img>.
 */
export function FeatureSplit({
  id,
  eyebrow,
  title,
  body,
  list,
  actions,
  image,
  imagePosition = "left",
  layout = "split",
  as: Heading = "h2",
  media,
}) {
  const paragraphs = Array.isArray(body) ? body : [body];
  if (layout === "wide") {
    return (
      <Card id={id} className="scroll-mt-6">
        {media ?? (
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 1440px) 1296px, 90vw"
            alt={image.alt}
            width={image.width ?? 1600}
            height={image.height ?? 900}
            loading="lazy"
            className="feather-edges block h-auto w-full"
          />
        )}
        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 md:gap-12 md:p-8 lg:gap-20 lg:p-12">
          <div>
            {eyebrow && <p className="mb-3 font-semibold md:mb-4">{eyebrow}</p>}
            <Heading className="text-h3 font-bold">{title}</Heading>
          </div>
          <div>
            <div className="grid gap-4">
              {paragraphs.filter(Boolean).map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            {list && <CheckList items={list} className="mt-6 md:mt-8" />}
            <Actions actions={actions} />
          </div>
        </div>
      </Card>
    );
  }
  return (
    <Card
      id={id}
      className="grid scroll-mt-6 grid-cols-1 md:grid-cols-2 md:items-center"
    >
      <div className={cn("aspect-square", imagePosition === "right" && "md:order-last")}>
        <img
          src={image.src}
          alt={image.alt}
          width={1500}
          height={1500}
          loading="lazy"
          className="feather-edges size-full object-cover"
        />
      </div>
      <div className="p-6 md:p-8 lg:p-12">
        {eyebrow && <p className="mb-3 font-semibold md:mb-4">{eyebrow}</p>}
        <Heading className="mb-5 text-h3 font-bold md:mb-6">{title}</Heading>
        <div className="grid gap-4">
          {paragraphs.filter(Boolean).map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        {list && <CheckList items={list} className="mt-6 md:mt-8" />}
        <Actions actions={actions} />
      </div>
    </Card>
  );
}
