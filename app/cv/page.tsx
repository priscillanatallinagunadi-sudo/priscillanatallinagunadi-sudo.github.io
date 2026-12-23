"use client";
import Link from "next/link";
import { useState } from "react";

const log = [
  [2026, "Research", "Blue carbon research, Lumiere Research Scholar Program"],
  [2026, "Science", "Perfect score, Hong Kong International Science Olympiad"],
  [2026, "Writing", "High Honors, Lumiere Essay Contest"],
  [2026, "Diplomacy", "Most Outstanding Delegate, SISKG NEJ MUN"],
  [2026, "School", "Joined Sinarmas World Academy"],
  [2025, "Leadership", "Began leading the Robotics and Literature clubs"],
  [2025, "Writing", "Merit, Foyle Young Poets Award"],
  [2024, "School", "Joined IPEKA BSD"],
] as const;
const kinds = ["All", ...new Set(log.map((x) => x[1]))];

export default function FlightLog() {
  const [kind, setKind] = useState("All");
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/" className="underline">Back to orbit</Link>
      <h1 className="mt-6 text-4xl">Flight Log</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {kinds.map((k) => <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className={`rounded-full border border-cream px-4 py-1 ${kind === k ? "bg-signal text-navy" : ""}`}>{k}</button>)}
      </div>
      <ol className="mt-8 border-l-2 border-dashed border-cream">
        {log.filter((x) => kind === "All" || x[1] === kind).map(([year, k, text]) => (
          <li key={text} className="enter relative mb-6 pl-6"><span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-signal" /><b>{year}, {k}</b><p>{text}</p></li>
        ))}
      </ol>
    </main>
  );
}
