"use client";
import { useEffect, useState } from "react";
import { startDrone, toggleMute } from "@/lib/sound";

const name = "Priscilla";

export default function Loader() {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const [sound, setSound] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("seen")) { setDone(true); return; }
    const id = setInterval(() => setPct((p) => Math.min(p + 1, 100)), 30);
    return () => clearInterval(id);
  }, []);

  const launch = (withSound: boolean) => {
    if (withSound) { startDrone(); setSound(true); }
    setLeaving(true);
    setTimeout(() => { sessionStorage.setItem("seen", "1"); setDone(true); }, 1300);
  };

  if (done) return sound ? (
    <button onClick={() => setMuted(toggleMute())} className="fixed bottom-4 right-4 z-40 rounded-full border border-cream px-4 py-2">{muted ? "Sound off" : "Sound on"}</button>
  ) : null;

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-[#10193a] transition-opacity duration-[1300ms] ${leaving ? "opacity-0" : ""}`}>
      <div className={`grid h-56 w-56 place-content-center rounded-full transition-transform duration-[1300ms] ease-in ${leaving ? "scale-[14]" : ""}`}
        style={{ background: `conic-gradient(#ffd58a ${pct}%, #ffffff18 0)` }}>
        <div className="h-52 w-52 rounded-full" style={{ background: `radial-gradient(circle, #ff7a3d ${pct / 3}%, #10193a ${pct / 2 + 20}%)` }} />
      </div>
      <h1 className="text-5xl tracking-wide" aria-label={name}>
        {name.split("").map((l, i) => (
          <span key={i} aria-hidden="true" className="inline-block transition duration-700" style={{ opacity: pct > i * 10 ? 1 : 0, transform: pct > i * 10 ? "none" : "translateY(12px)" }}>{l}</span>
        ))}
      </h1>
      {pct < 100 ? <p>A star is forming… {pct}%</p> : (
        <div className="enter flex flex-wrap justify-center gap-4">
          <button onClick={() => launch(true)} className="rounded-full bg-signal px-6 py-3 text-navy">Launch with sound</button>
          <button onClick={() => launch(false)} className="rounded-full border border-cream px-6 py-3">Launch quietly</button>
        </div>
      )}
      <button onClick={() => launch(false)} className="text-sm underline">Skip</button>
    </div>
  );
}
