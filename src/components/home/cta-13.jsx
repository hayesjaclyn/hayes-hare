"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

export function Cta13() {
  return (
    <section className="relative px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container grid grid-rows-1 items-start gap-y-5 md:grid-cols-2 md:gap-x-12 md:gap-y-8 lg:gap-x-20 lg:gap-y-16">
        <div>
          <h2 className="text-h2 font-bold">Ready to build something solid?</h2>
        </div>
        <div>
          <p className="text-regular">
            Secure your spot for $300. Pay just a $150 deposit today to lock in
            your date—the remaining $150 isn't due until we're finished!
          </p>
          <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
            <Button asChild>
<Link href="/start">Get started</Link>
</Button>
            <Button asChild variant="secondary">
<Link href="/work">See our work</Link>
</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
