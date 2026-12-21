import "@fontsource-variable/golos-text/index.css";
import "@fontsource-variable/unbounded/index.css";
import "./globals.css";
import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";
import { dictionary } from "@/content/dictionary";

export const metadata: Metadata = {
  title: dictionary.mn.meta.title,
  description: dictionary.mn.meta.description,
};

export default function RootLayout({ children }: { children: ReactNode }): ReactElement {
  return (
    <html lang="mn">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
