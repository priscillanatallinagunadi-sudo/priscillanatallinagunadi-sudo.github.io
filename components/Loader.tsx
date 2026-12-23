"use client";
import { useEffect, useState } from "react";
import { startDrone, toggleMute } from "@/lib/sound";

const lines = ["scanning… blue carbon", "scanning… orbits", "scanning… stories"];

export default function Loader() {
  const [pct, setPct] = useState(0);
  const [count, setCount] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [sound, setSound] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("seen")) {
      setDone(true);
      return;
    }
    const id = setInterval(() => setPct((p) => Math.min(p + 1, 100)), 35);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (count === null) return;
    if (count === 0) {
      sessionStorage.setItem("seen", "1");
      setDone(true);
      return;
    }
    const id = setTimeout(() => setCount(count - 1), 700);
    return () => clearTimeout(id);
  }, [count]);

  const launch = (withSound: boolean) => {
    if (withSound) {
      startDrone();
      setSound(true);
    }
    setCount(3);
  };

  if (done) {
    return sound ? (
      <button onClick={() => setMuted(toggleMute())} className="fixed bottom-4 right-4 z-40 rounded border border-signal px-3 py-2">
        {muted ? "Sound off" : "Sound on"}
      </button>
    ) : null;
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-navy p-6 text-center font-mono">
      {Array.from({ length: 60 }, (_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 animate-pulse rounded-full bg-cream motion-reduce:animate-none"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 97}%`, animationDelay: `${(i % 10) * 0.2}s`, opacity: pct / 100 }}
        />
      ))}

      {count !== null ? (
        <p className="relative text-8xl text-signal">{count}</p>
      ) : (
        <>
          <p className="relative">{pct < 100 ? `Acquiring signal… ${pct}%` : "Signal acquired"}</p>
          <div className="relative h-px w-64 bg-cream">
            <span className="absolute -top-3 h-6 w-0.5 bg-signal" style={{ left: `${pct}%` }} />
          </div>
          <p className="relative text-sm">{pct < 100 ? lines[Math.floor(pct / 34)] : "Priscilla Natallina Gunadi"}</p>
          {pct === 100 && (
            <div className="relative flex flex-wrap justify-center gap-4">
              <button onClick={() => launch(true)} className="rounded bg-signal px-5 py-3 text-navy">Launch with sound</button>
              <button onClick={() => launch(false)} className="rounded border border-signal px-5 py-3">Launch quietly</button>
            </div>
          )}
          <button onClick={() => setCount(0)} className="relative text-sm underline">Skip</button>
        </>
      )}
    </div>
  );
}