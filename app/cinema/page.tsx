"use client";
import Link from "next/link";
import { useState } from "react";

// Add each film's YouTube ID between the quotes
const reels = [{ title: "My short film (in progress)", id: "" }, { title: "Behind the scenes", id: "" }, { title: "Coming soon", id: "" }];

export default function Cinema() {
  const [seat, setSeat] = useState("");
  const [ticket, setTicket] = useState(false);
  const [n, setN] = useState(0);
  const film = reels[n];
  const turn = (d: number) => setN((n + d + reels.length) % reels.length);
  return (
    <main className="min-h-dvh overflow-hidden p-4 text-center text-cream" style={{ background: "linear-gradient(90deg,#4a0f14,#160608 18%,#160608 82%,#4a0f14)" }}>
      <Link href="/" className="underline">Back to orbit</Link>
      <h1 className="my-3 text-4xl">The Perihelion Picture House</h1>
      {!ticket ? (
        <button onClick={() => setTicket(true)} className="fly mx-auto mt-10 flex border-y-4 border-double border-[#7a1f2b] bg-[#e9d3a1] text-[#5a161f] shadow-2xl" style={{ fontFamily: "var(--serif)" }}>
          <span className="border-r-2 border-dashed border-[#7a1f2b] p-4 [writing-mode:vertical-rl]">No. 002026</span>
          <span className="px-10 py-6"><span className="block">Perihelion Picture House</span><span className="my-2 block text-4xl">ADMIT ONE</span><span className="block">Tear here to enter</span></span>
          <span className="border-l-2 border-dashed border-[#7a1f2b] p-4 [writing-mode:vertical-rl]">25 cents</span>
        </button>
      ) : (
        <>
          <div className={`relative mx-auto aspect-video max-w-2xl rounded bg-[#e8d2a8] text-[#3a1a10] transition-shadow duration-1000 ${seat ? "shadow-[0_0_90px_20px_#ffdca055]" : ""}`}>
            {seat && film.id ? (
              <iframe key={film.id} className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${film.id}`} title={film.title} allowFullScreen />
            ) : (
              <p className="grid h-full place-content-center p-4 text-2xl">{seat ? `${film.title}: the reel is not ready yet` : "Choose your seat"}</p>
            )}
          </div>
          {seat && (
            <div className="my-3 flex items-center justify-center gap-4">
              <button onClick={() => turn(-1)} aria-label="Previous film">◀</button>
              <p>{film.title}, seat {seat}</p>
              <button onClick={() => turn(1)} aria-label="Next film">▶</button>
            </div>
          )}
          <div className="mx-auto mt-8 max-w-3xl">
            {[0, 1, 2, 3].map((r) => (
              <div key={r} className="mt-2 flex justify-center gap-1" style={{ scale: `${0.82 + r * 0.06}` }}>
                {Array.from({ length: 10 }, (_, i) => {
                  const id = "ABCD"[r] + (i + 1);
                  return <button key={id} onClick={() => setSeat(id)} aria-label={`Seat ${id}`} className={`h-10 w-10 rounded-t-2xl border-b-4 border-black text-[10px] ${seat === id ? "bg-signal" : "bg-[#8a1c24]"}`}>{id}</button>;
                })}
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
