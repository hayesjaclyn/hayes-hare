import Link from "next/link";
import React from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/** Confirmation shown in place of a form after it's sent. */
export function FormSuccess({ title, children, action }) {
  return (
    <Card role="status" className="p-6 md:p-8">
      <h2 className="mb-5 text-h4 font-bold md:mb-6">{title}</h2>
      <p className="text-medium">{children}</p>
      {action && (
        <div className="mt-6 md:mt-8">
          <Button asChild variant="secondary">
            <Link href={action.href}>{action.label}</Link>
          </Button>
        </div>
      )}
    </Card>
  );
}
