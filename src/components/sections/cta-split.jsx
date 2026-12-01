import React from "react";

import { Actions } from "@/components/sections/section";

/**
 * Split call to action, from the homepage closing CTA (cta-13).
 * Title left, description + buttons right. Use inside a <Section>.
 * The standard offer sentence uses descriptionClassName="text-regular" (one step smaller).
 */
export function CtaSplit({ eyebrow, title, description, actions, descriptionClassName = "text-medium" }) {
  return (
    <div className="grid grid-rows-1 items-start gap-y-5 md:grid-cols-2 md:gap-x-12 md:gap-y-8 lg:gap-x-20 lg:gap-y-16">
      <div>
        {eyebrow && <p className="mb-3 font-semibold md:mb-4">{eyebrow}</p>}
        <h2 className="text-h2 font-bold">{title}</h2>
      </div>
      <div>
        <p className={descriptionClassName}>{description}</p>
        <Actions actions={actions} />
      </div>
    </div>
  );
}
