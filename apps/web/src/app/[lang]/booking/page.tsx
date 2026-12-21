import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactElement } from "react";
import { dictionary, isLocale } from "@/content/dictionary";
import { BookingConfirmationView } from "@/features/booking/BookingConfirmationView";
import { MiniHeader } from "@/features/layout/MiniHeader";

export const metadata: Metadata = { robots: { index: false } };

export default async function BookingPage({ params }: PageProps<"/[lang]/booking">): Promise<ReactElement> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionary[lang];
  return (
    <>
      <MiniHeader lang={lang} path="/booking" languageLabel={t.header.languageLabel} />
      <BookingConfirmationView homeHref={`/${lang}`} texts={t.booked} guestsOption={t.booking.guestsOption} shared={t.confirmation} />
    </>
  );
}
