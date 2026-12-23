import Link from "next/link";
import { worlds } from "@/data/worlds";

const planets = [
  ...worlds.map((w) => ({ name: w.name, color: w.color, href: `/worlds/${w.slug}` })),
  { name: "Library", color: "#d99a5b", href: "/library" },
];
const more = [["Screening Room", "/screening-room"], ["Listening Deck", "/listening-deck"], ["Cinema", "/cinema"], ["Flight Log", "/cv"], ["Contact", "/contact"]];

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden">
      <div className="system relative h-[min(94vw,82dvh)] w-[min(94vw,82dvh)]">
        <div className="enter absolute left-1/2 top-1/2 grid h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full text-center text-[#2a1606]" style={{ background: "radial-gradient(circle,#fff1c2,#ffb04d 60%,#ff7a3d)", boxShadow: "0 0 70px 20px #ff7a3d66" }}>
          <h1 className="text-[clamp(13px,2.6vmin,28px)] leading-tight">Priscilla<br />Natallina<br />Gunadi</h1>
          <p className="text-[clamp(9px,1.4vmin,13px)]">Researcher and engineer</p>
        </div>
        {planets.map((p, i) => (
          <div key={p.href} className="ring" style={{ width: `${44 + i * 13}%`, height: `${44 + i * 13}%`, animationDuration: `${40 + i * 18}s`, animationDelay: `-${i * 13}s` }}>
            <Link href={p.href} className="planet" style={{ animationDuration: `${40 + i * 18}s`, animationDelay: `-${i * 13}s` }}>
              <span className="mx-auto block h-9 w-9 rounded-full transition-transform hover:scale-125" style={{ background: `radial-gradient(circle at 30% 30%,#fff,${p.color} 45%,#223)` }} />
              {p.name}
            </Link>
          </div>
        ))}
      </div>
      <nav className="flex flex-wrap justify-center gap-4 p-3 text-sm">
        {more.map(([n, h]) => <Link key={h} href={h} className="underline">{n}</Link>)}
      </nav>
    </main>
  );
}
