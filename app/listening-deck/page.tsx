"use client";
import Link from "next/link";
import { useState } from "react";

const tracks = [
  { title: "Piano", file: "/audio/piano.mp3", story: "Playing since 2018." },
  { title: "Guitar", file: "/audio/guitar.mp3", story: "Lead guitarist of TheFlash." },
  { title: "Choir", file: "/audio/choir.mp3", story: "Varsity choir since 2026." },
];

export default function ListeningDeck() {
  const [current, setCurrent] = useState(tracks[0]);
  const [playing, setPlaying] = useState(false);

  return (
    <main className="mx-auto max-w-xl p-6 text-center">
      <Link href="/" className="underline">Back to orbit</Link>
      <h1 className="mt-6 text-4xl">Listening Deck</h1>

      <div
        className="mx-auto mt-8 grid h-64 w-64 animate-spin place-content-center rounded-full border-[24px] border-[#0E1730] bg-[#22345C] motion-reduce:animate-none"
        style={{ animationDuration: "4s", animationPlayState: playing ? "running" : "paused" }}
      >
        <div className="grid h-24 w-24 place-content-center rounded-full bg-signal text-navy">{current.title}</div>
      </div>

      <p className="mt-6">{current.story}</p>
      <audio
        key={current.file}
        src={current.file}
        controls
        className="mt-4 w-full"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <ul className="mt-6">
        {tracks.map((t) => (
          <li key={t.file}>
            <button
              onClick={() => { setCurrent(t); setPlaying(false); }}
              className={`w-full border-b border-[#5B6C99] py-3 text-left ${current.file === t.file ? "text-signal" : ""}`}
            >
              {t.title}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}