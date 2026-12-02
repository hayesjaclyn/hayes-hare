import Link from "next/link";
import React from "react";

import { Button } from "@/components/ui/button";

/**
 * Temporary page body for routes that don't have a designed page yet.
 * Built only from CLAUDE.md patterns: standard section shell, centred
 * max-w-lg header block, scheme-1. Replace with real sections per route.
 */
export function PlaceholderPage({ eyebrow, title, description, sections = [], links = [] }) {
  return (
    <>
      <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
        <div className="container">
          <div className="mx-auto w-full max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">{eyebrow}</p>
            <h1 className="mb-5 text-h2 font-bold md:mb-6">{title}</h1>
            <p className="text-medium">{description}</p>
            {links.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
                {links.map((link) => (
                  <Button key={link.href} asChild variant="secondary">
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="px-[5%] py-12 md:py-16 lg:py-20 scheme-1"
        >
          <div className="container border-t border-scheme-border pt-12 md:pt-16 lg:pt-20">
            <h2 className="mb-5 text-h3 font-bold md:mb-6">{section.label}</h2>
            <p className="text-medium">Content coming soon.</p>
          </div>
        </section>
      ))}
    </>
  );
}
