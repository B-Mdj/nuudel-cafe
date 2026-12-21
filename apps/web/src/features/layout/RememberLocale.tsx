"use client";

import type { Locale } from "@nuudel/shared";
import { useEffect } from "react";
import { localeCookie } from "@/lib/locale-cookie";

/** Stores the page's language in a cookie; the "/" redirect in next.config.ts reads it. */
export function RememberLocale({ lang }: { readonly lang: Locale }): null {
  useEffect(() => {
    document.cookie = localeCookie(lang);
  }, [lang]);
  return null;
}
