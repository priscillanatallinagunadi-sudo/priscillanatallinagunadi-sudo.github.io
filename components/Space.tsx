"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const facts = ["I did ballet as a kid.", "I sleep with my earphones in, listening to music.", "I love space.", "I enjoy baking.", "Want to say hello? Use the contact page."];
const spots = [["6%","18%"],["91%","24%"],["4%","72%"],["94%","66%"],["46%","94%"]];

export default function Space() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const comet = useRef<HTMLDivElement>(null);
  const [fact, setFact] = useState(-1);
  const [dents, setDents] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const draw = () => {
      const c = canvas.current!;
      c.width = innerWidth; c.height = innerHeight;
      const g = c.getContext("2d")!;
      for (let i = 0; i < 900; i++) {
        g.fillStyle = ["#fff", "#bcd8ff", "#ffd9a0"][i % 3];
        g.globalAlpha = Math.random();
        g.fillRect(Math.random() * c.width, Math.random() * c.height, i % 40 ? 1 : 2.5, i % 40 ? 1 : 2.5);
      }
    };
    const move = (e: PointerEvent) => { if (comet.current) comet.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; };
    const press = (e: PointerEvent) => setDents((d) => [...d.slice(-4), { id: Date.now(), x: e.clientX, y: e.clientY }]);
    draw();
    addEventListener("resize", draw); addEventListener("pointermove", move); addEventListener("pointerdown", press);
    return () => { removeEventListener("resize", draw); removeEventListener("pointermove", move); removeEventListener("pointerdown", press); };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
      {spots.map(([left, top], i) => (
        <button key={i} className="star" style={{ left, top }} onClick={() => setFact(i)} aria-label="Open a secret star">✦</button>
      ))}
      {fact >= 0 && (
        <div role="status" className="enter fixed bottom-6 left-6 z-40 max-w-xs rounded-3xl rounded-bl-none bg-cream p-4 text-navy">
          <p>{facts[fact]}</p>
          {fact === 4 && <Link href="/contact" className="block underline">Send a message</Link>}
          <button onClick={() => setFact(-1)} className="mt-2 text-sm underline">Close</button>
        </div>
      )}
      {dents.map((d) => <span key={d.id} className="dent" style={{ left: d.x, top: d.y }} />)}
      <div ref={comet} className="pointer-events-none fixed left-0 top-0 z-[70] hidden [@media(pointer:fine)]:block" style={{ transition: "transform .08s ease-out" }}>
        <span className="absolute -left-2 -top-2 h-4 w-4 rounded-full bg-[#ffd58a] shadow-[0_0_18px_8px_#ff7a3d88]" />
      </div>
    </>
  );
}
