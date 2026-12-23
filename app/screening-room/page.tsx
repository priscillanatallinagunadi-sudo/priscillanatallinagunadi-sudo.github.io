"use client";
import Link from "next/link";
import { useState } from "react";
import { films } from "@/data/films";

const stars = (n: number) => "★".repeat(Math.floor(n)) + (n % 1 ? "½" : "");

export default function ScreeningRoom() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <main className="mx-auto max-w-3xl p-6 text-center">
      <Link href="/" className="underline">Back to orbit</Link>
      <div className="mx-auto mt-6 grid h-20 w-20 place-content-center rounded-full border-4 border-signal text-2xl">PG</div>
      <h1 className="mt-3 text-4xl">Screening Room</h1>
      <p className="mt-2">{films.length} films observed</p>

      <h2 className="mt-8 text-2xl text-signal">Four favourites</h2>
      <p className="text-sm">Tap a porthole to read my review.</p>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {films.slice(0, 4).map((f) => (
          <button
            key={f.title}
            onClick={() => setOpen(open === f.title ? null : f.title)}
            aria-expanded={open === f.title}
            className="grid aspect-square place-content-center rounded-full border-8 border-[#5B6C99] bg-[#0E1730] p-3 transition hover:scale-105"
          >
            {open === f.title ? (
              <span className="text-xs">{f.review}</span>
            ) : (
              <span>{f.title}</span>
            )}
          </button>
        ))}
      </div>

      <h2 className="mt-10 text-2xl text-signal">Diary</h2>
      <ul className="mt-4 text-left">
        {films.map((f) => (
          <li key={f.title} className="border-b border-[#5B6C99] py-3">
            <p>{f.title} ({f.year}) <span className="text-signal">{stars(f.rating)}</span></p>
            <p className="text-sm">{f.pairing}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}