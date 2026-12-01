"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { images } from "@/content/images";
import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout504() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">Foundation</p>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Brand strategy and messaging
            </h2>
            <p className="text-medium">
              We start by digging into your core vision. Then we build a brand
              strategy and messaging framework that sets the course for
              everything else.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-4 md:mt-8">
              <Button asChild variant="secondary">
<Link href="/services#brand-strategy">Learn more</Link>
</Button>
              <Button asChild
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
              >
<Link href="/services">See details</Link>
</Button>
            </div>
          </div>
        </div>
        <Tabs defaultValue="tab-one" className="flex flex-col items-center">
          <TabsList className="relative mb-12 scrollbar-none flex w-screen flex-nowrap items-center gap-x-6 overflow-auto px-[5vw] md:mb-16 md:w-auto md:max-w-full md:px-0">
            <TabsTrigger
              value="tab-one"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Strategy
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Identity
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Messaging
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="tab-one"
            className="data-[state=active]:animate-tabs"
          >
            <Card className="grid grid-cols-1 md:grid-cols-2 md:items-center">
              <div className="aspect-square">
                <img
                  src={images.review.src}
                  className="size-full object-cover"
                  alt={images.review.alt}
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12">
                <p className="mb-3 font-semibold md:mb-4">Strategy</p>
                <h2 className="mb-5 text-h3 font-bold md:mb-6">
                  A strategy that sets the course
                </h2>
                <p>
                  We dig into your audience, your competitors and what makes you different, then turn it into positioning everything else is built on.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4 md:mt-8">
                  <Button asChild variant="secondary">
<Link href="/services#brand-strategy">Learn more</Link>
</Button>
                  <Button asChild
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                  >
<Link href="/services">See details</Link>
</Button>
                </div>
              </div>
            </Card>
          </TabsContent>
          <TabsContent
            value="tab-two"
            className="data-[state=active]:animate-tabs"
          >
            <Card className="grid grid-cols-1 md:grid-cols-2 md:items-center">
              <div className="aspect-[4/3]">
                <img
                  src={images.identity.src}
                  srcSet={images.identity.srcSet}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  width={images.identity.width}
                  height={images.identity.height}
                  loading="lazy"
                  className={`size-full object-cover ${images.identity.focus}`}
                  alt={images.identity.alt}
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12">
                <p className="mb-3 font-semibold md:mb-4">Identity</p>
                <h2 className="mb-5 text-h3 font-bold md:mb-6">
                  Visual identity that speaks before you do
                </h2>
                <p>
                  Your logo, colors, and typography are the first handshake. We
                  design them to be clear, memorable, and true to your brand.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4 md:mt-8">
                  <Button asChild variant="secondary">
<Link href="/services#visual-identity">Learn more</Link>
</Button>
                  <Button asChild
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                  >
<Link href="/services">See details</Link>
</Button>
                </div>
              </div>
            </Card>
          </TabsContent>
          <TabsContent
            value="tab-three"
            className="data-[state=active]:animate-tabs"
          >
            <Card className="grid grid-cols-1 md:grid-cols-2 md:items-center">
              <div className="aspect-square">
                <img
                  src={images.focus.src}
                  className="size-full object-cover"
                  alt={images.focus.alt}
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12">
                <p className="mb-3 font-semibold md:mb-4">Messaging</p>
                <h2 className="mb-5 text-h3 font-bold md:mb-6">
                  Words that sound like you
                </h2>
                <p>
                  A clear tone of voice and key messages, so your website, social posts and sales conversations all say the same thing.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4 md:mt-8">
                  <Button asChild variant="secondary">
<Link href="/services#brand-strategy">Learn more</Link>
</Button>
                  <Button asChild
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                  >
<Link href="/services">See details</Link>
</Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
