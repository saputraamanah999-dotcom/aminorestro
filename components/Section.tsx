import type { ReactNode } from "react";

export function Section({ eyebrow, title, children }: { eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      {eyebrow ? <p className="mb-3 text-sm font-bold uppercase tracking-[.32em] text-[#1f8f85]">{eyebrow}</p> : null}
      <h1 className="mb-7 max-w-3xl text-4xl font-black text-[#fff1d2] md:text-6xl">{title}</h1>
      {children}
    </section>
  );
}
