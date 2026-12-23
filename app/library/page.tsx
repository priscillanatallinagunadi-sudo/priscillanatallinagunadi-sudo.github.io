"use client";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/projects";

const colors: Record<string, string> = { Engineering: "#FF7A3D", Science: "#4FD1C5" };
const shelves = [...new Set(projects.map((p) => p.shelf))];

export default function Library() {
  const [slug, setSlug] = useState("");
  const [search, setSearch] = useState("");
  const book = projects.find((p) => p.slug === slug);
  const shown = projects.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/" className="underline">Back to orbit</Link>
      <h1 className="mt-6 text-4xl">Library</h1>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search the shelves"
        aria-label="Search projects"
        className="mt-4 w-full rounded bg-cream p-2 text-navy"
      />

      {book && (
        <article className="mt-6 rounded bg-cream p-6 text-navy">
          <h2 className="text-3xl">{book.title}</h2>
          <p className="mt-3">{book.summary}</p>
          <p className="mt-3">My role: {book.role}</p>
          <p className="mt-3">Result: {book.result}</p>
          <Link href={`/projects/${book.slug}`} className="mt-4 block underline">Read the full book</Link>
          {book.slug === "black-hole" && (
            <Link href="/worlds/observatory" className="mt-2 block underline">A secret passage opens…</Link>
          )}
          <button onClick={() => setSlug("")} className="mt-4 rounded border border-navy px-3 py-1">Close book</button>
        </article>
      )}

      {shelves.map((shelf) => (
        <section key={shelf} className="mt-8">
          <h2 className="text-xl">{shelf}</h2>
          <div className="flex min-h-56 items-end gap-2 overflow-x-auto border-b-8 border-[#7A5A3A] px-2 pt-6">
            {shown.filter((p) => p.shelf === shelf).map((p) => (
              <button
                key={p.slug}
                onClick={() => setSlug(p.slug)}
                aria-expanded={slug === p.slug}
                className={`h-48 w-14 shrink-0 rounded-t p-2 text-xs text-navy transition hover:-translate-y-3 ${slug === p.slug ? "-translate-y-5" : ""}`}
                style={{ background: colors[shelf] ?? "#B9A7FF", writingMode: "vertical-rl" }}
              >
                {p.title}
              </button>
            ))}
            <div
              className="h-48 w-14 shrink-0 animate-pulse rounded-t border border-dashed border-cream opacity-50 motion-reduce:animate-none"
              aria-hidden="true"
            />
          </div>
        </section>
      ))}
    </main>
  );
}