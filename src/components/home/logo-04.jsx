"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Logo4() {
  return (
    <section className="px-[5%] py-12 md:py-16 lg:py-20 scheme-1">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Recognized for building brands that last
            </h2>
            <p className="text-medium">
              Our work has earned nods from design and development circles. We
              build quiet, solid things that get noticed.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button asChild variant="secondary">
<Link href="/work">See awards</Link>
</Button>
              <Button asChild
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
              >
<Link href="/about">Details</Link>
</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex w-full items-center justify-center justify-self-center rounded-card bg-scheme-foreground px-4 pt-3.5 pb-4 md:p-3.5 min-h-16 md:min-h-18">
<span className="text-small">Award logo</span>
</div>
            <div className="flex w-full items-center justify-center justify-self-center rounded-card bg-scheme-foreground px-4 pt-3.5 pb-4 md:p-3.5 min-h-16 md:min-h-18">
<span className="text-small">Award logo</span>
</div>
            <div className="flex w-full items-center justify-center justify-self-center rounded-card bg-scheme-foreground px-4 pt-3.5 pb-4 md:p-3.5 min-h-16 md:min-h-18">
<span className="text-small">Award logo</span>
</div>
            <div className="flex w-full items-center justify-center justify-self-center rounded-card bg-scheme-foreground px-4 pt-3.5 pb-4 md:p-3.5 min-h-16 md:min-h-18">
<span className="text-small">Award logo</span>
</div>
            <div className="flex w-full items-center justify-center justify-self-center rounded-card bg-scheme-foreground px-4 pt-3.5 pb-4 md:p-3.5 min-h-16 md:min-h-18">
<span className="text-small">Award logo</span>
</div>
            <div className="flex w-full items-center justify-center justify-self-center rounded-card bg-scheme-foreground px-4 pt-3.5 pb-4 md:p-3.5 min-h-16 md:min-h-18">
<span className="text-small">Award logo</span>
</div>
            <div className="flex w-full items-center justify-center justify-self-center rounded-card bg-scheme-foreground px-4 pt-3.5 pb-4 md:p-3.5 min-h-16 md:min-h-18">
<span className="text-small">Award logo</span>
</div>
            <div className="flex w-full items-center justify-center justify-self-center rounded-card bg-scheme-foreground px-4 pt-3.5 pb-4 md:p-3.5 min-h-16 md:min-h-18">
<span className="text-small">Award logo</span>
</div>
          </div>
        </div>
      </div>
    </section>
  );
}
