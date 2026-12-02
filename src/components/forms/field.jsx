"use client";

import React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/** Field-level error, linked to its input via aria-describedby. */
function FieldError({ id, error }) {
  if (!error) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-small font-semibold">
      {error}
    </p>
  );
}

/** Label + Input / Textarea, laid out like the homepage form (contact-03). */
export function Field({ id, label, optional, error, multiline, hint, ...props }) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;
  const Control = multiline ? Textarea : Input;
  return (
    <div className="grid w-full items-center">
      <Label htmlFor={id} className="mb-2">
        {label}
        {optional && <span className="text-small">(optional)</span>}
      </Label>
      {hint && (
        <p id={hintId} className="mb-2 text-small">
          {hint}
        </p>
      )}
      <Control
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={multiline ? "min-h-[11.25rem] overflow-auto" : undefined}
        {...props}
      />
      <FieldError id={errorId} error={error} />
    </div>
  );
}

/** Checkbox + label pair (homepage "I accept the terms" pattern). */
export function CheckboxField({ id, children, checked, onCheckedChange, error }) {
  const errorId = `${id}-error`;
  return (
    <div>
      <div className="flex items-center gap-2 text-small">
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(value) => onCheckedChange(value === true)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <Label htmlFor={id} className="cursor-pointer">
          {children}
        </Label>
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (value) => EMAIL.test(value.trim());
