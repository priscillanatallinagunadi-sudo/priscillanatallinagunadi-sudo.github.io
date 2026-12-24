"use client";
import { useState, type PointerEvent } from "react";

export default function Envelope() {
  const [open, setOpen] = useState(false);
  const grab = (e: PointerEvent<HTMLElement>) => e.currentTarget.setPointerCapture(e.pointerId);
  const drag = (e: PointerEvent<HTMLElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const s = e.currentTarget.style;
    s.marginLeft = `${parseFloat(s.marginLeft || "0") + e.movementX}px`;
    s.marginTop = `${parseFloat(s.marginTop || "0") + e.movementY}px`;
  };
  return (
    <>
      <button className="envelope corner left-4" onClick={() => setOpen(true)}><span>memories</span></button>
      {open && (
        <div role="dialog" aria-label="Memory envelope" className="fixed inset-0 z-[47] overflow-hidden bg-black/80">
          {[1, 2, 3, 4, 5, 6].map((n, i) => (
            <figure key={n} className="photo" onPointerDown={grab} onPointerMove={drag} style={{ left: `${8 + (i % 3) * 30}%`, top: `${12 + Math.floor(i / 3) * 36}%`, rotate: `${((i * 7) % 15) - 7}deg`, animationDelay: `${i * 0.12}s` }}>
              <div style={{ backgroundImage: `url(/photos/memory-${n}.jpg)` }}>coming soon</div>
              <figcaption>memory no. {n}</figcaption>
            </figure>
          ))}
          <button autoFocus onClick={() => setOpen(false)} className="oval absolute bottom-6 left-1/2 -translate-x-1/2">tuck them away</button>
        </div>
      )}
    </>
  );
}
