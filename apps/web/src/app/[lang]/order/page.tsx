import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactElement } from "react";
import { dictionary, isLocale } from "@/content/dictionary";
import { OrderConfirmationView } from "@/features/checkout/OrderConfirmationView";
import { MiniHeader } from "@/features/layout/MiniHeader";

export const metadata: Metadata = { robots: { index: false } };

export default async function OrderPage({ params }: PageProps<"/[lang]/order">): Promise<ReactElement> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionary[lang];
  return (
    <>
      <MiniHeader lang={lang} path="/order" languageLabel={t.header.languageLabel} />
      <OrderConfirmationView homeHref={`/${lang}`} texts={t.order} shared={t.confirmation} />
    </>
  );
}
