import Link from "next/link";
import React from "react";

import { Button } from "@/components/ui/button";
import { images } from "@/content/images";

/**
 * Homepage hero. Header block on scheme-2 (sage), then the brand illustration
 * full width beneath it, never cropped or overlaid, so the hare stays visible
 * at every size. The illustration's sky is the same sage, so the two join
 * without a visible edge. If the illustration changes, re-check that match.
 */
export function Header113() {
  const { hero } = images;
  return (
    <section className="scheme-2">
      {/* Centred type stack: eyebrow, headline, short intro, one button,
          small reassurance line (layout modelled on the owner's reference). */}
      <div className="px-[5%] pt-8 pb-12 md:pt-12 md:pb-16 lg:pt-14 lg:pb-20">
        <div className="container">
          <div className="mx-auto flex max-w-lg flex-col items-center text-center">
            {/* Eyebrow sits high, close to the navbar, with clear space before the headline.
                The bottom padding keeps a band of open sky between the text and the bird. */}
            <p className="mb-6 text-small font-semibold tracking-widest md:mb-8 lg:mb-10">
              Hayes &amp; Hare · Branding &amp; Web
            </p>
            <h1 className="text-h2 font-bold text-balance">
              From vision to{" "}
              <span className="whitespace-nowrap">market-ready</span> presence
            </h1>
            <p className="mt-5 max-w-md text-medium md:mt-6">
              We shape your core vision into a website that attracts, engages
              and converts the right audience.
            </p>
            <div className="mt-6 md:mt-8">
              <Button asChild variant="gilt" size="sm">
                <Link href="/start">Get early access</Link>
              </Button>
            </div>
            <p className="mt-3 text-small md:mt-4">
              Just a $150 deposit to lock in your date.
            </p>
          </div>
        </div>
      </div>
      <img
        src={hero.src}
        srcSet={hero.srcSet}
        sizes="100vw"
        width={hero.width}
        height={hero.height}
        alt={hero.alt}
        fetchPriority="high"
        className="block h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,black_6%)]"
      />
    </section>
  );
}
