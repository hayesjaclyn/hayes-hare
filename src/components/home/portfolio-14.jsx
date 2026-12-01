"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { images } from "@/content/images";
import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Portfolio14() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <div className="mx-auto mb-12 max-w-lg text-center md:mb-18 lg:mb-20">
          <p className="mb-3 font-semibold md:mb-4">Work</p>
          <h2 className="mb-5 text-h2 font-bold md:mb-6">Selected projects</h2>
          <p className="text-medium">
            Real results for real clients. See how we've transformed brands.
          </p>
        </div>
        <div className="columns-1 after:block md:columns-2 md:gap-x-8 lg:columns-3">
          <Card className="mb-8 break-inside-avoid">
            <div>
              <Link href="/work/northline-coffee" tabIndex={-1} aria-hidden="true">
                <img
                  src={images.project1.src}
                  className="size-full object-cover"
                  alt={images.project1.alt}
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <Link href="/work/northline-coffee">Northline Coffee</Link>
              </h3>
              <p>
                Rebrand and e-commerce site that boosted online sales by 40%.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>Branding</Badge>
                <Badge>Web design</Badge>
                <Badge>Development</Badge>
              </div>
              <Button
                title="View project"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
                asChild={true}
                className="mt-5 md:mt-6"
              >
                <Link href="/work/northline-coffee">View project<span className="sr-only">: Northline Coffee</span></Link>
              </Button>
            </div>
          </Card>
          <Card className="mb-8 break-inside-avoid">
            <div>
              <Link href="/work/summit-outfitters" tabIndex={-1} aria-hidden="true">
                <img
                  src={images.project2.src}
                  className="size-full object-cover"
                  alt={images.project2.alt}
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <Link href="/work/summit-outfitters">Summit Outfitters</Link>
              </h3>
              <p>
                Full brand overhaul and custom Shopify store for outdoor gear.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>Strategy</Badge>
                <Badge>Identity</Badge>
                <Badge>E-commerce</Badge>
              </div>
              <Button
                title="View project"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
                asChild={true}
                className="mt-5 md:mt-6"
              >
                <Link href="/work/summit-outfitters">View project<span className="sr-only">: Summit Outfitters</span></Link>
              </Button>
            </div>
          </Card>
          <Card className="mb-8 break-inside-avoid">
            <div>
              <Link href="/work/lakeside-dental" tabIndex={-1} aria-hidden="true">
                <img
                  src={images.project3.src}
                  className="size-full object-cover"
                  alt={images.project3.alt}
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <Link href="/work/lakeside-dental">Lakeside Dental</Link>
              </h3>
              <p>
                Modern website with online booking, improving patient
                engagement.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>UX/UI</Badge>
                <Badge>Development</Badge>
                <Badge>SEO</Badge>
              </div>
              <Button
                title="View project"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
                asChild={true}
                className="mt-5 md:mt-6"
              >
                <Link href="/work/lakeside-dental">View project<span className="sr-only">: Lakeside Dental</span></Link>
              </Button>
            </div>
          </Card>
          <Card className="mb-8 break-inside-avoid">
            <div>
              <Link href="/work/harbor-law" tabIndex={-1} aria-hidden="true">
                <img
                  src={images.project4.src}
                  className="size-full object-cover"
                  alt={images.project4.alt}
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <Link href="/work/harbor-law">Harbor Law</Link>
              </h3>
              <p>
                Professional brand identity and responsive site for legal firm.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>Branding</Badge>
                <Badge>Web design</Badge>
                <Badge>Content</Badge>
              </div>
              <Button
                title="View project"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
                asChild={true}
                className="mt-5 md:mt-6"
              >
                <Link href="/work/harbor-law">View project<span className="sr-only">: Harbor Law</span></Link>
              </Button>
            </div>
          </Card>
          <Card className="mb-8 break-inside-avoid">
            <div>
              <Link href="/work/greenleaf-organics" tabIndex={-1} aria-hidden="true">
                <img
                  src={images.project5.src}
                  className="size-full object-cover"
                  alt={images.project5.alt}
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <Link href="/work/greenleaf-organics">Greenleaf Organics</Link>
              </h3>
              <p>
                E-commerce platform with subscription model for organic produce.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>E-commerce</Badge>
                <Badge>Development</Badge>
                <Badge>Maintenance</Badge>
              </div>
              <Button
                title="View project"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
                asChild={true}
                className="mt-5 md:mt-6"
              >
                <Link href="/work/greenleaf-organics">View project<span className="sr-only">: Greenleaf Organics</span></Link>
              </Button>
            </div>
          </Card>
          <Card className="mb-8 break-inside-avoid">
            <div>
              <Link href="/work/city-bakery" tabIndex={-1} aria-hidden="true">
                <img
                  src={images.project6.src}
                  className="size-full object-cover"
                  alt={images.project6.alt}
                />
              </Link>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <Link href="/work/city-bakery">City Bakery</Link>
              </h3>
              <p>Warm, inviting brand and website that tells their story.</p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>Identity</Badge>
                <Badge>Web design</Badge>
                <Badge>Copywriting</Badge>
              </div>
              <Button
                title="View project"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
                asChild={true}
                className="mt-5 md:mt-6"
              >
                <Link href="/work/city-bakery">View project<span className="sr-only">: City Bakery</span></Link>
              </Button>
            </div>
          </Card>
        </div>
        <div className="mt-8 flex justify-center md:mt-18 lg:mt-20">
          <Button asChild variant="secondary">
<Link href="/work">View all</Link>
</Button>
        </div>
      </div>
    </section>
  );
}
