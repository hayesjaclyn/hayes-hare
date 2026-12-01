import React from "react";

import { Card } from "@/components/ui/card";
import { headingId } from "@/content/insights";

/**
 * Renders article body blocks (see src/content/insights.js) with system
 * type roles: h2 → text-h4, paragraphs → text-medium, notes → outlined Card.
 * Keep it inside a max-w-lg column for a comfortable line length.
 *
 * `[&_p]:normal-case` cancels the base rule in globals.css that uppercases a
 * <p> placed right before a heading (meant for eyebrows, not article text).
 */
export function ArticleBody({ blocks }) {
  return (
    <div className="grid gap-6 [&_p]:normal-case">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={i}
                id={headingId(block.text)}
                className="mt-6 scroll-mt-6 text-h4 font-bold md:mt-8"
              >
                {block.text}
              </h2>
            );
          case "ul":
          case "ol": {
            const List = block.type;
            return (
              <List
                key={i}
                className={`grid gap-3 pl-6 text-medium ${block.type === "ol" ? "list-decimal" : "list-disc"}`}
              >
                {block.items.map((item) => (
                  <li key={item} className="pl-1">
                    {item}
                  </li>
                ))}
              </List>
            );
          }
          case "note":
            return (
              <Card key={i} role="note" className="p-6 md:p-8">
                <p className="mb-2 font-semibold">{block.title}</p>
                <p className="text-medium">{block.text}</p>
              </Card>
            );
          default:
            return (
              <p key={i} className="text-medium">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
