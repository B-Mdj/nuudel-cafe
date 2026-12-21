import type { z } from "zod";
import type { Dictionary } from "../content/types";
import type { ApiFailure } from "./api";

/** Top-level field names with a problem, from a client-side zod check. */
export function issueFields(error: z.ZodError): ReadonlySet<string> {
  return new Set(error.issues.map((issue) => String(issue.path[0] ?? "")));
}

/** Top-level field names the API rejected. `fields` keys are dotted paths such as "items.0.qty". */
export function failureFields(failure: ApiFailure | null): ReadonlySet<string> {
  if (failure?.kind !== "validation") return new Set();
  return new Set(Object.keys(failure.fields).map((path) => path.split(".")[0] ?? path));
}

/**
 * Text for a failure that no field explains. Validation failures on fields the form
 * shows are reported next to those fields instead, so they return null.
 */
export function failureMessage(
  failure: ApiFailure | null,
  shownFields: ReadonlySet<string>,
  errors: Dictionary["errors"],
): string | null {
  if (failure === null) return null;
  if (failure.kind === "network") return errors.network;
  if (failure.kind === "validation" && [...failureFields(failure)].every((f) => shownFields.has(f))) return null;
  return errors.generic;
}

export function digitCount(phone: string): number {
  return phone.replace(/\D/g, "").length;
}
