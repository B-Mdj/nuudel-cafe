export type Locale = "mn" | "en";

export type LocalizedText = Readonly<Record<Locale, string>>;

export type MenuTag = "popular" | "new";

export interface MenuItem {
  readonly id: string;
  readonly name: LocalizedText;
  readonly description: LocalizedText;
  /** Whole tögrög. */
  readonly price: number;
  readonly tag?: MenuTag;
}

export interface MenuCategory {
  readonly id: string;
  readonly name: LocalizedText;
  readonly items: readonly MenuItem[];
}
