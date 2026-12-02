import React from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Outcome figures in outlined cards (testimonial card padding: p-6 md:p-8). */
export function StatGrid({ stats, columns = 3 }) {
  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
      )}
    >
      {stats.map((stat) => (
        <Card key={`${stat.value}-${stat.label}`} className="flex flex-col-reverse p-6 md:p-8">
          <dt className="mt-2 text-medium">{stat.label}</dt>
          <dd className="font-heading text-h2">{stat.value}</dd>
        </Card>
      ))}
    </dl>
  );
}

/** Before/after image pair. */
export function BeforeAfter({ before, after, name }) {
  const frames = [
    { label: "Before", image: before },
    { label: "After", image: after },
  ];
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
      {frames.map(({ label, image }) => (
        <figure key={label}>
          <img
            src={image.src}
            alt={`${name}, ${label.toLowerCase()}: ${image.alt}`}
            width={2000}
            height={1500}
            loading="lazy"
            className="aspect-video w-full rounded-image object-cover"
          />
          <figcaption className="mt-3 text-small font-semibold md:mt-4">
            {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
