"use client";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/projects";

const leather = ["#7b2d26", "#1f4d46", "#27365c", "#8a6a3a", "#4a2c2a", "#b5532f", "#d8c9a3"];
const perShelf = 3;

export default function Library() {
  const [slug, setSlug] = useState("");
  const book = projects.find((p) => p.slug === slug);
  const shelves = Array.from({ length: Math.max(4, Math.ceil(projects.length / perShelf)) }, (_, s) => projects.slice(s * perShelf, (s + 1) * perShelf));
  const filler = (s: number, from: number, n: number) => Array.from({ length: n }, (_, i) => {
    const k = s * 17 + from + i;
    return <span key={from + i} aria-hidden="true" className="shrink-0 rounded-t-sm border-y-4 border-[#c9a45c55]" style={{ width: 9 + ((k * 7) % 14), height: 70 + ((k * 13) % 55), background: leather[k % 7] }} />;
  });

  return (
    <main className="mx-auto max-w-4xl p-4">
      <Link href="/" className="underline">Back to orbit</Link>
      <h1 className="my-4 text-center text-4xl">The project library</h1>
      <p className="mb-4 text-center">Pick a glowing book.</p>
      <div className="rounded border-[14px] border-[#8b5a2b] bg-[#2a170c] shadow-2xl">
        {shelves.map((row, s) => (
          <div key={s} className="flex h-44 items-end gap-[2px] overflow-x-auto border-b-[14px] border-[#9a6532] px-2" style={{ boxShadow: "inset 0 14px 20px #000a" }}>
            {filler(s, 0, 4)}
            {row.map((p, i) => (
              <span key={p.slug} className="contents">
                <button onClick={() => setSlug(p.slug)} className="glow mx-1 h-40 w-11 shrink-0 rounded-t border-y-4 border-[#ffd58a] px-1 text-[11px] text-cream" style={{ background: leather[(s + i) % 6], writingMode: "vertical-rl" }}>{p.title}</button>
                {filler(s, 10 + i * 5, 4)}
              </span>
            ))}
            {filler(s, 40, 14)}
          </div>
        ))}
      </div>
      {book && (
        <div role="dialog" aria-modal="true" aria-label={book.title} className="fixed inset-0 z-40 grid place-content-center overflow-y-auto bg-black/70 p-4" style={{ perspective: 1400 }}>
          <div key={book.slug} className="fly grid w-[min(92vw,760px)] rounded-lg border-8 border-[#7b2d26] bg-cream text-navy sm:grid-cols-2">
            <section className="border-navy/20 p-6 sm:border-r">
              <h2 className="text-3xl">{book.title}</h2>
              <p className="mt-4">{book.summary}</p>
              <p className="mt-4 italic">{book.shelf}</p>
            </section>
            <section className="p-6">
              <h3 className="font-bold">My role</h3><p>{book.role}</p>
              <h3 className="mt-4 font-bold">Result</h3><p>{book.result}</p>
              <Link href={`/projects/${book.slug}`} className="mt-6 block underline">Open the full project page</Link>
              <button autoFocus onClick={() => setSlug("")} className="mt-4 rounded-full border border-navy px-4 py-2">Put the book back</button>
            </section>
          </div>
        </div>
      )}
    </main>
  );
}
