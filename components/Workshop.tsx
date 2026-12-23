"use client";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/projects";

export default function Workshop() {
  const [level, setLevel] = useState(30);
  const danger = level >= 70;

  return (
    <section
      className="mt-8 rounded border border-cream p-5"
      style={{ backgroundImage: "linear-gradient(#ffffff14 1px, transparent 1px), linear-gradient(90deg, #ffffff14 1px, transparent 1px)", backgroundSize: "24px 24px" }}
    >
      <h2 className="text-2xl text-signal">Flood-warning demo</h2>
      <div className="relative mt-4 h-40 border-x-4 border-b-4 border-cream">
        <div className="absolute inset-x-0 bottom-0 bg-[#3A7BD5] transition-all" style={{ height: `${level}%` }} />
        <div className="absolute inset-x-0 border-t-2 border-dashed border-signal" style={{ bottom: "70%" }} />
      </div>
      <input type="range" min="0" max="100" value={level} onChange={(e) => setLevel(Number(e.target.value))} aria-label="Water level" className="mt-3 w-full" />
      <p className={danger ? "text-signal" : ""}>{danger ? "Warning: water is above the alert line!" : "Water level is safe."}</p>
      <p className="text-sm">An illustration with made-up levels, not live data.</p>

      <h2 className="mt-8 text-2xl text-signal">Mission reports</h2>
      {projects.filter((p) => p.shelf === "Engineering").map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="mt-3 block border border-cream p-3">
          {p.title}: {p.result}
        </Link>
      ))}
    </section>
  );
}