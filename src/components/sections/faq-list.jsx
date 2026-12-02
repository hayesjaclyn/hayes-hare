import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * Accordion FAQ, from the homepage FAQ section (faq-02).
 * groups: [{ id, title, items: [{ q, a }] }]. Group titles render only when
 * there's more than one group ("FAQ group title" role: text-h4).
 */
export function FaqList({ groups }) {
  const showTitles = groups.length > 1;
  return (
    <div className="grid gap-12 md:gap-16">
      {groups.map((group) => (
        <div key={group.id} id={group.id} className="scroll-mt-6">
          {showTitles && (
            <h2 className="mb-5 text-h4 font-bold md:mb-6">{group.title}</h2>
          )}
          <Accordion type="multiple">
            {group.items.map((item, i) => (
              <AccordionItem key={item.q} value={`${group.id}-${i}`}>
                <AccordionTrigger className="text-left text-medium md:py-5">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </div>
  );
}
