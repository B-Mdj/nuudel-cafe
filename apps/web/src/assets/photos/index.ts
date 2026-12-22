import type { StaticImageData } from "next/image";
import bakery from "./bakery-fried-dough.jpg";
import classics from "./classics-dumplings.jpg";
import hero from "./hero-buuz.jpg";
import interior from "./visit-interior.jpg";

// Sources, licence and credits: PHOTOS.md.
export const photos = { hero, interior } as const;

/** Keyed by menu category ID from `@nuudel/shared`. A category without a photo shows only its list. */
export const categoryPhotos: Readonly<Record<string, StaticImageData>> = { classics, bakery };
