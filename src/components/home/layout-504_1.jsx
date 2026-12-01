"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { images } from "@/content/images";
import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout504_1() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">Grow</p>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Post-launch support that keeps you growing
            </h2>
            <p className="text-medium">
              After launch, we keep your site running smoothly with technical
              SEO, content integration, and ongoing maintenance. So you can
              focus on your business while we keep your brand growing.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-4 md:mt-8">
              <Button asChild variant="secondary">
<Link href="/services#seo-and-maintenance">Learn more</Link>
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
              Technical SEO
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Content integration
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Maintenance
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="tab-one"
            className="data-[state=active]:animate-tabs"
          >
            <Card className="grid grid-cols-1 md:grid-cols-2 md:items-center">
              <div className="aspect-square">
                <img
                  src={images.wall.src}
                  className="size-full object-cover"
                  alt={images.wall.alt}
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12">
                <p className="mb-3 font-semibold md:mb-4">SEO</p>
                <h2 className="mb-5 text-h3 font-bold md:mb-6">
                  Technical SEO that gets you found
                </h2>
                <p>
                  We optimize your site's structure and speed so search engines
                  can find and rank you higher.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4 md:mt-8">
                  <Button asChild variant="secondary">
<Link href="/services#seo-and-maintenance">Learn more</Link>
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
              <div className="aspect-square">
                <img
                  src={images.laptopChat.src}
                  className="size-full object-cover"
                  alt={images.laptopChat.alt}
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12">
                <p className="mb-3 font-semibold md:mb-4">SEO</p>
                <h2 className="mb-5 text-h3 font-bold md:mb-6">
                  Technical SEO that gets you found
                </h2>
                <p>
                  We optimize your site's structure and speed so search engines
                  can find and rank you higher.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4 md:mt-8">
                  <Button asChild variant="secondary">
<Link href="/services#seo-and-maintenance">Learn more</Link>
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
                  src={images.conversation.src}
                  className="size-full object-cover"
                  alt={images.conversation.alt}
                />
              </div>
              <div className="p-6 md:p-8 lg:p-12">
                <p className="mb-3 font-semibold md:mb-4">SEO</p>
                <h2 className="mb-5 text-h3 font-bold md:mb-6">
                  Technical SEO that gets you found
                </h2>
                <p>
                  We optimize your site's structure and speed so search engines
                  can find and rank you higher.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4 md:mt-8">
                  <Button asChild variant="secondary">
<Link href="/services#seo-and-maintenance">Learn more</Link>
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
