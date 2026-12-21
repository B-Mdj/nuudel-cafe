import type { StaticImageData } from "next/image";
import bakery from "./bakery-fried-dough.jpg";
import classics from "./classics-dumplings.jpg";
import drinks from "./drinks-milk-tea.jpg";
import hero from "./hero-buuz.jpg";
import interior from "./visit-interior.jpg";

// All from Unsplash under the Unsplash License (free to use, no attribution required; the footer credits it anyway).
// hero: FWFHxrn5OGA by Tuguldur Baatar · classics: nPfEuj6w2qI by ji jiali · bakery: UX62NxIWp0s by Yulin Wang
// drinks: WnSqqgzMYng by Jackson Barger · interior: F_tgnJBIArw by Phước Sang
export const photos = { hero, interior } as const;

/** Keyed by menu category ID from `@nuudel/shared`. */
export const categoryPhotos: Readonly<Record<string, StaticImageData>> = { classics, bakery, drinks };
