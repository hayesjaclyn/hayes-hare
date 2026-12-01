"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { images } from "@/content/images";
import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout375() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">Process</p>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              How we build your brand
            </h2>
            <p className="text-medium">
              A clear path from first conversation to launch and beyond.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:gap-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card className="flex flex-col">
              <div className="flex items-center justify-center">
                <img
                  src={images.plants.src}
                  alt={images.plants.alt}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6">
                <div>
                  <p className="mb-2 text-small font-semibold">Discover</p>
                  <h3 className="mb-2 text-h5 font-bold">We listen first</h3>
                  <p>
                    We dig into your vision, market, and goals to set the course.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-6">
                  <Button asChild
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                  >
<Link href="/services#process">Learn more</Link>
</Button>
                </div>
              </div>
            </Card>
            <Card className="flex flex-col">
              <div className="flex items-center justify-center">
                <img
                  src={images.coffee.src}
                  alt={images.coffee.alt}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6">
                <div>
                  <p className="mb-2 text-small font-semibold">Strategy</p>
                  <h3 className="mb-2 text-h5 font-bold">We map the route</h3>
                  <p>
                    Positioning, messaging, and a sitemap that everything else builds on.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-6">
                  <Button asChild
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                  >
<Link href="/services#process">Learn more</Link>
</Button>
                </div>
              </div>
            </Card>
            <Card className="flex flex-col">
              <div className="flex items-center justify-center">
                <img
                  src={images.desk.src}
                  alt={images.desk.alt}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6">
                <div>
                  <p className="mb-2 text-small font-semibold">Craft</p>
                  <h3 className="mb-2 text-h5 font-bold">We craft the look</h3>
                  <p>
                    Identity and page designs, shaped with your feedback at every stage.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-6">
                  <Button asChild
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                  >
<Link href="/services#process">Learn more</Link>
</Button>
                </div>
              </div>
            </Card>
            <Card className="flex flex-col">
              <div className="flex items-center justify-center">
                <img
                  src={images.conversation.src}
                  alt={images.conversation.alt}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6">
                <div>
                  <p className="mb-2 text-small font-semibold">Build</p>
                  <h3 className="mb-2 text-h5 font-bold">We build it solid</h3>
                  <p>
                    Custom development, tested on every screen size, then launch.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-6">
                  <Button asChild
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                  >
<Link href="/services#process">Learn more</Link>
</Button>
                </div>
              </div>
            </Card>
            {/* Grow card: transparent tree illustration, never cropped.
                Card ≥ 34rem wide (container query): the tree fills the card and the
                text sits in the open space under its branches (right of the trunk,
                below the lanterns). Narrower: tree above, text below. */}
            <Card className="@container flex flex-col justify-center sm:col-span-2 sm:col-start-1 sm:row-span-2 sm:row-start-3 lg:col-span-2 lg:col-start-3 lg:row-span-2 lg:row-start-1">
              <div className="relative mx-auto w-full max-w-md">
                <div className="flex justify-center px-6 pt-6 @[34rem]:p-0">
                  <img
                    src={images.lanternTree.src}
                    srcSet={images.lanternTree.srcSet}
                    sizes="(min-width: 992px) 40vw, (min-width: 768px) 80vw, 70vw"
                    width={images.lanternTree.width}
                    height={images.lanternTree.height}
                    loading="lazy"
                    alt={images.lanternTree.alt}
                    className="h-auto max-h-80 w-auto @[34rem]:max-h-none @[34rem]:w-full"
                  />
                </div>
                <div className="p-6 md:p-8 @[34rem]:absolute @[34rem]:top-[37%] @[34rem]:right-0 @[34rem]:left-[54%] @[34rem]:p-0 @[34rem]:pr-8">
                <div>
                  <p className="mb-2 text-small font-semibold">Grow</p>
                  <h3 className="mb-5 text-h3 font-bold md:mb-6">
                    We keep it running and growing
                  </h3>
                  <p>
                    Technical SEO, content integration, and maintenance to keep
                    your brand strong after launch.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button asChild variant="secondary">
<Link href="/start">Get started</Link>
</Button>
                  <Button asChild variant="link" size="link" iconRight={<ChevronRight className="text-scheme-text" />}>
<Link href="/services#seo-and-maintenance">See details</Link>
</Button>
                </div>
              </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
