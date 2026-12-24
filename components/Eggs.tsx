"use client";
import { useEffect, useState } from "react";

const eggs: Record<string, [string, string]> = {
  ballet: ["petal", "A secret pirouette! I did ballet as a kid."],
  bake: ["cupcake", "Something smells sweet. I enjoy baking."],
  space: ["meteor", "Meteor shower! I love space."],
  music: ["note", "I sleep with my earphones in, listening to music."],
};

export default function Eggs() {
  const [egg, setEgg] = useState("");
  useEffect(() => {
    let typed = "", taps = 0, timer = 0;
    const show = (k: string) => { setEgg(k); clearTimeout(timer); timer = window.setTimeout(() => setEgg(""), 6000); };
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea")) return;
      typed = (typed + e.key.toLowerCase()).slice(-12);
      const hit = Object.keys(eggs).find((k) => typed.endsWith(k));
      if (hit) { typed = ""; show(hit); }
    };
    const click = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(".sun") && ++taps % 5 === 0) show("space");
    };
    addEventListener("keydown", key); addEventListener("click", click);
    return () => { removeEventListener("keydown", key); removeEventListener("click", click); clearTimeout(timer); };
  }, []);
  if (!egg) return null;
  const [shape, words] = eggs[egg];
  return (
    <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
      {Array.from({ length: 40 }, (_, i) => <i key={i} className={`fall ${shape}`} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 13) * 0.22}s` }} />)}
      <p role="status" className="plaque absolute left-1/2 top-1/3 -translate-x-1/2 text-center">{words}</p>
    </div>
  );
}
