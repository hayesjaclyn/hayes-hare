import React from "react";
import { Check } from "relume-icons";

import { cn } from "@/lib/utils";

/** Ticked list for deliverables / what's included. */
export function CheckList({ items, className }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check className="size-6 shrink-0 text-gilt-dark" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
