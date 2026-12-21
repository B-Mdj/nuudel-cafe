import type { Locale } from "@nuudel/shared";

interface Dictionary {
  readonly meta: { readonly title: string; readonly description: string };
  readonly placeholder: { readonly heading: string; readonly body: string };
}

export const dictionary: Readonly<Record<Locale, Dictionary>> = {
  mn: {
    meta: {
      title: "Нүүдэл кафе",
      description: "Улаанбаатар дахь зохиомол кафены үзүүлэх вэбсайт.",
    },
    placeholder: {
      heading: "Нүүдэл",
      body: "Зохиомол кафены үзүүлэх вэбсайт. Удахгүй нээгдэнэ.",
    },
  },
  en: {
    meta: {
      title: "Nuudel Café",
      description: "A demo website for a fictional café in Ulaanbaatar.",
    },
    placeholder: {
      heading: "Nuudel",
      body: "A demo website for a fictional café. Coming soon.",
    },
  },
};
