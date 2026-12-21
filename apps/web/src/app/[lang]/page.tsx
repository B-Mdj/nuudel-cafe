import { notFound } from "next/navigation";
import type { ReactElement } from "react";
import { dictionary, isLocale } from "@/content/dictionary";
import { BookingSection } from "@/features/booking/BookingSection";
import { Hero } from "@/features/home/Hero";
import { VisitSection } from "@/features/home/VisitSection";
import { AlkhanStrip } from "@/features/layout/AlkhanStrip";
import { SiteFooter } from "@/features/layout/SiteFooter";
import { SiteHeader } from "@/features/layout/SiteHeader";
import { MenuSection } from "@/features/menu/MenuSection";

export default async function HomePage({ params }: PageProps<"/[lang]">): Promise<ReactElement> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionary[lang];
  return (
    <>
      <SiteHeader lang={lang} texts={t.header} />
      <main className="flex-1">
        <Hero texts={t.hero} />
        <AlkhanStrip size="large" />
        <MenuSection lang={lang} texts={t.menu} />
        <BookingSection lang={lang} texts={t.booking} errors={t.errors} />
        <VisitSection texts={t.visit} />
      </main>
      <SiteFooter texts={t.footer} />
    </>
  );
}
