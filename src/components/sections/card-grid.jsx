import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const columnClasses = {
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5",
};

/**
 * Grid of cards, from the homepage process section (layout-375).
 * Item: { eyebrow?, title, body, image?, imageShape?: "square", action?: { label, href } }
 */
export function CardGrid({ items, columns = 3 }) {
  return (
    <div className={cn("grid grid-cols-1 gap-6 md:gap-8", columnClasses[columns])}>
      {items.map((item) => (
        <Card key={item.title} className="flex flex-col">
          {item.image && (
            <div className={cn("flex items-center justify-center", item.imageShape === "square" && "aspect-square")}>
              <img
                src={item.image.src}
                alt={item.image.alt}
                width={1500}
                height={1500}
                loading="lazy"
                className="size-full object-cover"
              />
            </div>
          )}
          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              {item.eyebrow && (
                <p className="mb-2 text-small font-semibold">{item.eyebrow}</p>
              )}
              <h3 className="mb-2 text-h5 font-bold">{item.title}</h3>
              <p>{item.body}</p>
            </div>
            {item.action && (
              <div className="mt-5 flex items-center gap-4 md:mt-6">
                <Button
                  asChild
                  variant="link"
                  size="link"
                  iconRight={<ChevronRight className="text-scheme-text" />}
                >
                  <Link href={item.action.href}>{item.action.label}</Link>
                </Button>
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
