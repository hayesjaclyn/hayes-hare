import Link from "next/link";
import React from "react";

import { insightTopics } from "@/components/layout/site-config";
import { cn } from "@/lib/utils";

/**
 * Insights topic links, styled like the homepage tab triggers (layout-504):
 * underline on the current item, scrolls sideways on small screens.
 */
export function TopicNav({ current = "all" }) {
  const items = [
    { key: "all", label: "All", href: "/insights" },
    ...insightTopics.map((t) => ({ key: t.slug, label: t.label, href: `/insights/${t.slug}` })),
  ];
  return (
    <nav aria-label="Insights topics" className="mb-12 md:mb-16">
      <ul className="scrollbar-none flex flex-nowrap items-center justify-start gap-x-6 overflow-auto md:justify-center">
        {items.map((item) => {
          const active = item.key === current;
          return (
            <li key={item.key} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex border-b py-2 whitespace-nowrap",
                  active ? "border-scheme-text" : "border-transparent",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
