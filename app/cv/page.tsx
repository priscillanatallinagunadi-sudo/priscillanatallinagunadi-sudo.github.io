"use client";
import Link from "next/link";
import { useState } from "react";

const frames = [["2024", "New school"], ["2025", "Robotics"], ["2025", "Poetry"], ["2026", "Olympiads"], ["2026", "Mangroves"], ["2026", "Looking up"]];

const reel = [
  ["2024", "✎", "New chapter", "I joined IPEKA BSD."],
  ["2025", "⚙", "Robots", "I began leading the Robotics Club."],
  ["2025", "✒", "A poem", "Merit, Foyle Young Poets Award."],
  ["2026", "⚗", "Perfect score", "Hong Kong International Science Olympiad."],
  ["2026", "❦", "Mangroves", "Started blue carbon research with Lumiere."],
  ["2026", "⚑", "Delegate", "Most Outstanding Delegate, SISKG NEJ MUN."],
  ["2026", "♬", "On stage", "Best Director at IPEKA BSD."],
  ["2026", "✈", "Next stop", "I joined Sinarmas World Academy."],
];

export default function FlightLog() {
  const [turn, setTurn] = useState(0);
  const click = () => {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = "square"; osc.frequency.value = 140;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
    osc.connect(gain).connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.08);
    osc.onended = () => ctx.close();
  };
  const spin = (to: number) => { click(); setTurn(to); };
  const n = ((turn % 8) + 8) % 8;
  const [year, , title, text] = reel[n];
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16 pt-24 text-center">
      <h1 className="text-7xl">Flight Deluxe</h1>
      <p className="text-xl">Disc 1. Click a window or turn the reel.</p>
      <div className="relative mx-auto mt-6 aspect-square w-[min(92vw,560px)]">
        <div className="reel" style={{ rotate: `${-turn * 45}deg` }}>
          {reel.map(([y, icon, name], i) => (
            <button key={name} aria-label={`${name}, ${y}`} onClick={() => spin(turn + (((i - n + 12) % 8) - 4))} className="window" style={{ transform: `rotate(${i * 45}deg) translateY(calc(min(92vw,560px) * -0.37))`, backgroundImage: `url(/photos/flight-${i + 1}.jpg), url(/art/marsmap1k.jpg)` }}>{icon}</button>
          ))}
        </div>
        <div key={n} className="viewer" role="status">
          <span className="text-lg">{year}</span>
          <b>{title}</b>
          <span>{text}</span>
        </div>
        <span className="pointer" aria-hidden="true">▼</span>
      </div>
      <div className="mt-6 flex justify-center gap-4">
        <button className="oval" onClick={() => spin(turn - 1)}>← rewind</button>
        <button className="oval" onClick={() => spin(turn + 1)}>next slide →</button>
      </div>
      <h2 className="mt-16 text-5xl">My year in frames</h2>
      <p>Scroll or swipe sideways.</p>
      <div className="strip" tabIndex={0}>
        {frames.map(([year, name], i) => (
          <figure key={name}>
            <div style={{ backgroundImage: `url(/photos/strip-${i + 1}.jpg)` }} />
            <figcaption>{year} · {name}</figcaption>
          </figure>
        ))}
      </div>
      <Link href="/newspaper" className="oval mt-10 inline-block">Read the research newspaper</Link>
    </main>
  );
}
