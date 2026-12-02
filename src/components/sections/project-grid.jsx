import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/** Tag row (CLAUDE.md §6 "Tag row"). */
export function TagList({ tags, className = "mt-3 flex flex-wrap gap-2 md:mt-4" }) {
  return (
    <div className={className}>
      {tags.map((tag) => (
        <Badge key={tag}>{tag}</Badge>
      ))}
    </div>
  );
}

/** Masonry project cards, from the homepage portfolio section (portfolio-14). */
export function ProjectGrid({ projects }) {
  return (
    <div className="columns-1 after:block md:columns-2 md:gap-x-8 lg:columns-3">
      {projects.map((project) => {
        const href = `/work/${project.slug}`;
        return (
          <Card key={project.slug} className="mb-8 break-inside-avoid">
            <Link href={href} tabIndex={-1} aria-hidden="true">
              <img
                src={project.image.src}
                alt=""
                width={2000}
                height={1500}
                loading="lazy"
                className="size-full object-cover"
              />
            </Link>
            <div className="px-5 py-6 sm:px-6">
              <p className="mb-2 text-small font-semibold">{project.industry}</p>
              <h3 className="mb-2 text-h5 font-bold">
                <Link href={href}>{project.name}</Link>
              </h3>
              <p>{project.summary}</p>
              <TagList tags={project.tags} />
              <Button
                asChild
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
                className="mt-5 md:mt-6"
              >
                <Link href={href}>
                  View case study<span className="sr-only">: {project.name}</span>
                </Link>
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
