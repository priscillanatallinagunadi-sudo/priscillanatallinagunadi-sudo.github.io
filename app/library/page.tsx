"use client";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/projects";

const leather = ["#5e1f1a", "#163a34", "#1e2a4a", "#6b4f27", "#3a201f", "#8a3d22"];

export default function Library() {
  const [slug, setSlug] = useState("");
  const book = projects.find((p) => p.slug === slug);
  const rows = Array.from({ length: Math.max(4, Math.ceil(projects.length / 3)) }, (_, s) => projects.slice(s * 3, s * 3 + 3));
  const filler = (s: number, n: number) => Array.from({ length: n }, (_, i) => (
    <span key={i} aria-hidden="true" className="spine shrink-0" style={{ width: 11 + ((s * 7 + i * 5) % 15), height: 90 + ((s * 29 + i * 13) % 50), background: leather[(s + i * 5) % 6] }} />
  ));
  return (
    <main className="mx-auto max-w-4xl px-3 py-24">
      <Link href="/">Back to orbit</Link>
      <h1 className="text-center text-5xl">The Perihelion Library</h1>
      <p className="mb-6 text-center italic">Draw out a glowing volume.</p>
      <div className="bookcase">
        {rows.map((row, s) => (
          <div key={s} className="shelf">
            {filler(s, 6)}
            {row.map((p, i) => (
              <span key={p.slug} className="contents">
                <button onClick={() => setSlug(p.slug)} className="spine glow mx-1 h-40 w-12 shrink-0 text-xs text-[#f6dfa0] [writing-mode:vertical-rl]" style={{ background: leather[(s + i) % 6] }}>{p.title}</button>
                {filler(s + i + 2, 5)}
              </span>
            ))}
            {filler(s + 9, 16)}
          </div>
        ))}
      </div>
      {book && (
        <div role="dialog" aria-label={book.title} className="fixed inset-0 z-[48] grid place-content-center overflow-y-auto bg-black/80 p-4">
          <div key={slug} className="fly tome">
            <section>
              <h2 className="text-3xl">{book.title}</h2>
              <p className="dropcap mt-4">{book.summary}</p>
            </section>
            <section>
              <h3 className="text-xl">My role</h3><p>{book.role}</p>
              <h3 className="mt-4 text-xl">Result</h3><p>{book.result}</p>
              <Link href={`/projects/${book.slug}`} className="mt-6 block underline">Read the full volume</Link>
              <button autoFocus onClick={() => setSlug("")} className="mt-4 border border-[#5e1f1a] px-4 py-2">Return to the shelf</button>
            </section>
          </div>
        </div>
      )}
    </main>
  );
}
