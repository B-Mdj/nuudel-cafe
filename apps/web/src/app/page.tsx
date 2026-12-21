import type { ReactElement } from "react";
import { dictionary } from "@/content/dictionary";

export default function HomePage(): ReactElement {
  const { mn, en } = dictionary;
  return (
    <main className="grid min-h-dvh place-content-center gap-3 p-6 text-center">
      <h1 className="font-display text-4xl">{mn.placeholder.heading}</h1>
      <p>{mn.placeholder.body}</p>
      <p lang="en">{en.placeholder.body}</p>
    </main>
  );
}
