import React from "react";

import { Actions } from "@/components/sections/section";

/**
 * Full-bleed photo band with white text, from the homepage dark feature
 * section (layout-467). The only place white text appears in scheme-1.
 * Actions should use the on-photo variants: secondary-alt / link-alt / alternate.
 */
export function ImageBand({ id, eyebrow, title, description, points = [], actions, image }) {
  return (
    <section id={id} className="relative px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 gap-x-12 gap-y-5 md:grid-cols-2 lg:gap-x-20">
          <div>
            {eyebrow && (
              <p className="mb-3 font-semibold text-white md:mb-4">{eyebrow}</p>
            )}
            <h2 className="mb-5 text-h2 font-bold text-white md:mb-6">{title}</h2>
            {description && (
              <p className="text-medium text-white">{description}</p>
            )}
            <Actions actions={actions} />
          </div>
          {points.length > 0 && (
            <div className="md:self-end">
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                {points.map((point) => (
                  <div key={point.title}>
                    <h3 className="mb-3 text-h6 font-bold text-white md:mb-4">
                      {point.title}
                    </h3>
                    <p className="text-white">{point.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src={image.src}
          alt=""
          width={2000}
          height={1500}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-pond-darkest/60" />
      </div>
    </section>
  );
}
