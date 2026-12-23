"use client";
import { useState } from "react";
import { orbit } from "@/lib/orbit";

export default function BlackHole() {
  const [r0, setR0] = useState(10);
  const [k, setK] = useState(1.1);
  const { points, fate } = orbit(r0, k);
  const path = points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

  return (
    <section className="mt-8">
      <svg viewBox="-40 -40 80 80" className="w-full rounded bg-[#0E1730]">
        <circle r="2" fill="black" stroke="#FF7A3D" strokeWidth="0.3" />
        <polyline points={path} fill="none" stroke="#4FD1C5" strokeWidth="0.25" />
        <circle cx={r0} cy="0" r="0.7" fill="#F4EFE6" />
      </svg>
      <p className="mt-3 text-signal">{fate}</p>
      <label className="mt-4 block">
        Starting distance: {r0} M
        <input type="range" min="8" max="20" step="1" value={r0} onChange={(e) => setR0(Number(e.target.value))} className="w-full" />
      </label>
      <label className="mt-4 block">
        Sideways push: {k.toFixed(2)} (1.00 is a circle)
        <input type="range" min="0.8" max="1.5" step="0.01" value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full" />
      </label>
    </section>
  );
}
