"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent as Press } from "react";

const wins = [
  "Perfect score, Hong Kong International Science Olympiad, 2026.",
  "PETA AIR won 1st Place at Gemini AI Camp.",
  "My cleanup drone removed 15 kg of floating plastic in one run.",
  "High Honors, Lumiere Essay Contest, 2026.",
  "Most Outstanding Delegate, SISKG NEJ MUN, 2026.",
  "1st Place, IGMF Piano, 2021.",
  "Best Director, IPEKA BSD, 2026.",
];
const spots = [["7%","22%"],["92%","28%"],["5%","62%"],["94%","60%"],["30%","7%"],["70%","93%"],["46%","95%"]];
const lines: Record<string, string> = {
  "/": "Hi, I’m Pip! Tap a planet, or hunt the seven stars.",
  "/library": "Pick a glowing book!",
  "/cinema": "Tear your ticket, then choose a seat.",
  "/listening-deck": "Choose a song to open the player.",
  "/contact": "Write a letter. I’ll watch it fly.",
};

export default function Space() {
  const path = usePathname();
  const canvas = useRef<HTMLCanvasElement>(null);
  const comet = useRef<HTMLSpanElement>(null);
  const pip = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [found, setFound] = useState<number[]>([]);
  const [open, setOpen] = useState(-1);
  const [talk, setTalk] = useState(true);

  useEffect(() => setTalk(true), [path]);

  useEffect(() => {
    const draw = () => {
      const c = canvas.current!;
      c.width = innerWidth; c.height = innerHeight;
      const g = c.getContext("2d")!;
      for (let i = 0; i < 900; i++) {
        g.fillStyle = ["#fff", "#bcd8ff", "#ffd9a0"][i % 3];
        g.globalAlpha = Math.random();
        const s = i % 40 ? 1 : 2.5;
        g.fillRect(Math.random() * c.width, Math.random() * c.height, s, s);
      }
    };
    let last = 0;
    const move = (e: globalThis.PointerEvent) => {
      if (comet.current) comet.current.style.translate = `${e.clientX}px ${e.clientY}px`;
      pip.current?.querySelectorAll<HTMLElement>(".pupil").forEach((p) => {
        const r = p.parentElement!.getBoundingClientRect();
        const a = Math.atan2(e.clientY - r.y, e.clientX - r.x);
        p.style.translate = `${Math.cos(a) * 3}px ${Math.sin(a) * 3}px`;
      });
      if (e.pointerType !== "mouse" || e.timeStamp - last < 60 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      last = e.timeStamp;
      const dust = document.createElement("i");
      dust.className = "dust";
      dust.style.left = `${e.clientX}px`; dust.style.top = `${e.clientY}px`;
      dust.onanimationend = () => dust.remove();
      document.body.appendChild(dust);
    };
    const press = (e: globalThis.PointerEvent) => {
      const dent = document.createElement("i");
      dent.className = "dent";
      dent.style.left = `${e.clientX}px`; dent.style.top = `${e.clientY}px`;
      dent.onanimationend = () => dent.remove();
      document.body.appendChild(dent);
    };
    draw();
    addEventListener("resize", draw); addEventListener("pointermove", move); addEventListener("pointerdown", press);
    return () => { removeEventListener("resize", draw); removeEventListener("pointermove", move); removeEventListener("pointerdown", press); };
  }, []);

  const hold = (e: Press<HTMLButtonElement>) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX - el.offsetLeft, y: e.clientY - el.offsetTop };
  };
  const haul = (e: Press<HTMLButtonElement>) => {
    if (!drag.current) return;
    const s = e.currentTarget.style;
    s.left = `${e.clientX - drag.current.x}px`; s.top = `${e.clientY - drag.current.y}px`; s.right = s.bottom = "auto";
  };

  return (
    <>
      <canvas ref={canvas} className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
      {spots.map(([left, top], i) => (
        <button key={i} className="star" style={{ left, top }} onClick={() => { setOpen(i); setFound((f) => f.includes(i) ? f : [...f, i]); }} aria-label={`Open achievement star ${i + 1}`}>{found.includes(i) ? "★" : "✦"}</button>
      ))}
      {open >= 0 && (
        <div key={open} role="status" className="enter fixed bottom-6 left-4 z-40 max-w-xs rounded-3xl rounded-bl-none bg-cream p-4 text-navy">
          <p>{wins[open]}</p>
          <p className="text-sm">{found.length === wins.length ? "You found every star! ✨" : `${found.length} of ${wins.length} stars found`}</p>
          <button onClick={() => setOpen(-1)} className="text-sm underline">Close</button>
        </div>
      )}
      <button ref={pip} className="pip" onPointerDown={hold} onPointerMove={haul} onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)} onClick={() => setTalk((t) => !t)} aria-label="Pip, your guide. Drag or tap.">
        {talk && <span className="bubble">{lines[path] ?? "Look around, there’s lots to find!"}</span>}
        <span className="face"><span className="eye"><span className="pupil" /></span><span className="eye"><span className="pupil" /></span><span className="smile" /></span>
      </button>
      {path !== "/" && (
        <Link href="/" className="rocket" aria-label="Back to orbit"><svg viewBox="0 0 40 40" width="42" height="42" aria-hidden="true" className="ship"><path d="M20 2c8 6 9 16 6 26H14C11 18 12 8 20 2z" fill="#f4efe6" stroke="#3b1605" strokeWidth="1.5"/><circle cx="20" cy="15" r="4" fill="#8fb8ff" stroke="#3b1605"/><path d="M14 22l-7 10 8-3M26 22l7 10-8-3" fill="#a3262f"/><path className="flame" d="M16 29q4 12 8 0z" fill="#ffd58a"/></svg></Link>
      )}
      <span ref={comet} className="comet" aria-hidden="true" />
    </>
  );
}
