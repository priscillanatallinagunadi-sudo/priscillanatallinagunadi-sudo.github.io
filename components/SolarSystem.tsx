"use client";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";

const planets = [
  { name: "Studio", note: "make things", href: "/worlds/studio", size: 100, orbit: 0.25, speed: 0.08, start: 0.4, tex: "url(/art/saturnmap.jpg)", ring: true },
  { name: "Flight Log", note: "where I’ve been", href: "/cv", size: 74, orbit: 0.35, speed: 0.06, start: 2.1, tex: "url(/art/marsmap1k.jpg)" },
  { name: "Contact", note: "say hello", href: "/contact", size: 78, orbit: 0.45, speed: 0.045, start: 5.3, tex: "url(/art/earthmap1k.jpg)", moon: true },
];

export default function SolarSystem() {
  const box = useRef<HTMLDivElement>(null);
  const bodies = useRef<(HTMLAnchorElement | null)[]>([]);
  const held = useRef(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const angle = planets.map((p) => p.start);
    let last = performance.now(), pace = 1, frame = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      pace += ((held.current || still ? 0 : 1) - pace) * Math.min(dt * 4, 1);
      const w = box.current!.clientWidth, h = box.current!.clientHeight;
      planets.forEach((p, i) => {
        angle[i] += p.speed * pace * dt;
        const el = bodies.current[i]!;
        const depth = Math.sin(angle[i]);
        el.style.transform = `translate3d(${w / 2 + Math.cos(angle[i]) * w * p.orbit}px, ${h / 2 + depth * h * p.orbit}px, 0) translate(-50%,-50%) scale(${(w < 600 ? 0.7 : 1) * (1 + depth * 0.15)})`;
        el.style.zIndex = depth > 0 ? "20" : "5";
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={box} className="relative mx-auto h-dvh w-full max-w-6xl overflow-hidden">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {planets.map((p) => (
          <ellipse key={p.name} cx="50" cy="50" rx={p.orbit * 100} ry={p.orbit * 100} fill="none" stroke="#d9a55a" strokeOpacity=".65" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="sun absolute left-1/2 top-1/2 z-10 grid h-[min(46vw,270px)] w-[min(46vw,270px)] -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full text-center" style={{ backgroundImage: "radial-gradient(circle,#fff3cfaa,#ffb04d33 55%,#00000000), url(/art/sunmap.jpg)" }}>
        <h1 className="text-[clamp(24px,4.6vmin,46px)] leading-none text-[#3b1605]">Priscilla<br />Natallina<br />Gunadi</h1>
      </div>
      {planets.map((p, i) => (
        <Link key={p.name} href={p.href} ref={(el) => { bodies.current[i] = el; }}
          onPointerEnter={() => (held.current = true)} onPointerLeave={() => (held.current = false)}
          onFocus={() => (held.current = true)} onBlur={() => (held.current = false)}
          className="world absolute left-0 top-0 flex flex-col items-center">
          <span className="relative block" style={{ width: p.size, height: p.size }}>
            {p.ring && <span className="saturn" />}
            <span className="globe" style={{ "--tex": p.tex } as CSSProperties} />
            {p.ring && <span className="saturn front" />}
            {p.moon && <span className="moon" />}
          </span>
          <span className="tag">{p.name}<small>{p.note}</small></span>
        </Link>
      ))}
      <span className="shoot" aria-hidden="true" />
    </div>
  );
}
