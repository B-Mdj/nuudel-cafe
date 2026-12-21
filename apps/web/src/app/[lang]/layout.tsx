import "@fontsource-variable/rubik/index.css";
import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactElement } from "react";
import { dictionary, isLocale, locales } from "@/content/dictionary";
import { CartProvider } from "@/features/cart/CartProvider";
import { RememberLocale } from "@/features/layout/RememberLocale";

export const dynamicParams = false;

export function generateStaticParams(): { lang: string }[] {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = dictionary[lang];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      languages: { ...Object.fromEntries(locales.map((locale) => [locale, `/${locale}`])), "x-default": "/" },
    },
  };
}

export default async function LocaleLayout({ params, children }: LayoutProps<"/[lang]">): Promise<ReactElement> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { cart, qpay, errors } = dictionary[lang];
  return (
    <html lang={lang}>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink antialiased">
        <RememberLocale lang={lang} />
        <CartProvider lang={lang} texts={{ cart, qpay, errors }}>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
