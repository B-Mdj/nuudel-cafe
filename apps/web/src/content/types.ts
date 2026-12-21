/** Strings with {placeholders} are filled with `fill` from `@/lib/fill`. */
export interface Dictionary {
  readonly meta: { readonly title: string; readonly description: string };
  readonly header: {
    readonly navLabel: string;
    readonly menu: string;
    readonly book: string;
    readonly visit: string;
    readonly cart: string;
    /** {count} */
    readonly cartAria: string;
    readonly languageLabel: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly title: string;
    readonly line: string;
    readonly ctaMenu: string;
    readonly ctaBook: string;
  };
  readonly menu: {
    readonly title: string;
    readonly sub: string;
    readonly add: string;
    readonly added: string;
    /** {name} */
    readonly addAria: string;
    readonly tags: { readonly popular: string; readonly new: string };
  };
  readonly booking: {
    readonly title: string;
    readonly lead: string;
    readonly groupTitle: string;
    readonly groupText: string;
    readonly date: string;
    readonly time: string;
    readonly guests: string;
    /** {count} */
    readonly guestsOption: string;
    readonly name: string;
    readonly phone: string;
    readonly phonePlaceholder: string;
    readonly note: string;
    readonly optional: string;
    readonly notePlaceholder: string;
    readonly submit: string;
    readonly submitting: string;
    readonly errors: {
      readonly date: string;
      readonly name: string;
      readonly phoneEmpty: string;
      /** {count} */
      readonly phoneLength: string;
      readonly guests: string;
      readonly time: string;
      readonly note: string;
    };
  };
  readonly visit: {
    readonly title: string;
    readonly address: string;
    readonly city: string;
    readonly walkIn: string;
    readonly hoursTitle: string;
    readonly hours: readonly { readonly day: string; readonly time: string }[];
    readonly call: string;
  };
  readonly footer: { readonly text: string; readonly madeBy: string; readonly photoCredit: string };
  /** Alt text for the photos. */
  readonly photos: {
    readonly hero: string;
    readonly interior: string;
    readonly categories: { readonly classics: string; readonly bakery: string; readonly drinks: string };
  };
  readonly cart: {
    readonly title: string;
    readonly close: string;
    readonly emptyTitle: string;
    readonly emptyText: string;
    readonly browse: string;
    /** {price} */
    readonly unit: string;
    /** {name} */
    readonly decrease: string;
    /** {name} */
    readonly increase: string;
    readonly name: string;
    readonly phone: string;
    readonly phonePlaceholder: string;
    readonly pickup: string;
    readonly asap: string;
    readonly closed: string;
    readonly total: string;
    /** {count} */
    readonly items: string;
    readonly pay: string;
    readonly paying: string;
    readonly payNote: string;
    readonly errors: {
      readonly name: string;
      readonly phoneEmpty: string;
      /** {count} */
      readonly phoneLength: string;
      readonly pickup: string;
      readonly items: string;
    };
  };
  readonly qpay: {
    readonly title: string;
    readonly back: string;
    readonly amount: string;
    readonly qrLabel: string;
    readonly scan: string;
    readonly waiting: string;
    readonly demoTitle: string;
    readonly demoText: string;
    readonly checkNow: string;
    readonly checkFailed: string;
    readonly paidTitle: string;
    /** {amount} */
    readonly paidText: string;
    readonly reference: string;
    readonly viewOrder: string;
  };
  readonly order: {
    readonly badge: string;
    readonly title: string;
    /** {name} */
    readonly thanks: string;
    readonly reference: string;
    readonly pickup: string;
    /** {time} */
    readonly asapAt: string;
    readonly where: string;
    readonly whereValue: string;
    /** {count} */
    readonly items: string;
  };
  readonly booked: {
    readonly badge: string;
    readonly title: string;
    /** {name} */
    readonly text: string;
    readonly reference: string;
    readonly date: string;
    readonly time: string;
    readonly guests: string;
    readonly policy: string;
    /** {weekday} {day} {month} {monthName} */
    readonly dateFormat: string;
    /** Sunday first, as Date#getUTCDay counts. */
    readonly weekdays: readonly string[];
    readonly monthNames: readonly string[];
  };
  readonly confirmation: {
    readonly home: string;
    readonly call: string;
    readonly missingTitle: string;
    readonly missingText: string;
  };
  readonly errors: {
    readonly network: string;
    readonly generic: string;
  };
}
