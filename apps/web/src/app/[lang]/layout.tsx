import "@fontsource-variable/rubik/index.css";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactElement } from "react";
import { dictionary, isLocale, locales } from "@/content/dictionary";
import { CartProvider } from "@/features/cart/CartProvider";
import { RememberLocale } from "@/features/layout/RememberLocale";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export const viewport: Viewport = { themeColor: "#17325E" };

export function generateStaticParams(): { lang: string }[] {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = dictionary[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    openGraph: {
      type: "website",
      siteName: meta.title,
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      locale: lang === "mn" ? "mn_MN" : "en_US",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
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
