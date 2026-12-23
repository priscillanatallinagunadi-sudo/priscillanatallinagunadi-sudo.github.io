"use client";
import Link from "next/link";
import { useState } from "react";
import { films } from "@/data/films";
import { projects } from "@/data/projects";

const stars = (n: number) => "★".repeat(Math.floor(n)) + (n % 1 ? "½" : "");
const tints = ["#6b3f4f", "#2f5560", "#6a5a32", "#3c3f6b"];
const tabs = ["Profile", "Films", "Diary", "Reviews"];

export default function ScreeningRoom() {
  const [tab, setTab] = useState("Profile");
  const [open, setOpen] = useState<(typeof films)[number] | null>(null);
  const posters = (list: typeof films) => (
    <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#456] pt-3 sm:grid-cols-4">
      {list.map((f, i) => (
        <button key={f.title} onClick={() => setOpen(f)} className="flex aspect-[2/3] flex-col justify-end rounded border border-[#ffffff33] p-2 text-left text-white hover:border-[#00c030] hover:border-2" style={{ background: `linear-gradient(160deg,${tints[i % 4]},#14181c)` }}>
          <span>{f.title}</span><span className="text-[#00c030]">{stars(f.rating)}</span>
        </button>
      ))}
    </div>
  );
  return (
    <main className="min-h-dvh bg-[#14181c] pb-12 text-[#99aabb]">
      <div className="h-48" style={{ background: "radial-gradient(ellipse at 50% 80%,#7a4a63,#2a1b2a 55%,#14181c)" }} />
      <div className="mx-auto max-w-4xl px-4">
        <Link href="/" className="underline">Back to orbit</Link>
        <header className="mt-3 flex flex-wrap items-center gap-4">
          <div className="grid h-20 w-20 place-content-center rounded-full bg-signal text-2xl text-[#14181c]">PG</div>
          <div className="mr-auto"><h1 className="text-2xl text-white">priscilla</h1><p>Screening room, still in progress</p></div>
          {[[films.length, "Films"], [projects.length, "Projects"], [3, "Lists"]].map(([n, l]) => (
            <p key={l} className="border-l border-[#456] pl-4 text-center"><b className="block text-2xl text-white">{n}</b>{l}</p>
          ))}
        </header>
        <nav className="mt-5 flex justify-center gap-5 border border-[#345] p-3">
          {tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`border-b-2 ${tab === t ? "border-[#00c030] text-white" : "border-transparent"}`}>{t}</button>)}
        </nav>
        {open && (
          <div className="enter mt-4 rounded bg-[#2c3440] p-4 text-white">
            <h2 className="text-xl">{open.title} ({open.year}) <span className="text-[#00c030]">{stars(open.rating)}</span></h2>
            <p className="mt-2">{open.review}</p><p className="mt-2 text-[#99aabb]">{open.pairing}</p>
            <button onClick={() => setOpen(null)} className="mt-2 underline">Close</button>
          </div>
        )}
        <div className="mt-6 grid gap-8 md:grid-cols-[2fr_1fr]">
          <section>
            {(tab === "Profile" || tab === "Films") && <><h2>Favourite films</h2>{posters(films.slice(0, 4))}</>}
            {tab === "Profile" && <><h2 className="mt-6">Recent activity</h2>{posters([...films].reverse().slice(0, 4))}</>}
            {(tab === "Diary" || tab === "Reviews") && films.map((f) => (
              <button key={f.title} onClick={() => setOpen(f)} className="block w-full border-b border-[#345] py-3 text-left">
                <span className="text-white">{f.title}</span> <span className="text-[#00c030]">{stars(f.rating)}</span>
                {tab === "Reviews" && <span className="block">{f.review}</span>}
              </button>
            ))}
          </section>
          <aside>
            <h2 className="border-b border-[#456]">Watchlist</h2><p className="py-2">Coming soon</p>
            <h2 className="mt-4 border-b border-[#456]">Lists</h2>
            {["Made me look up", "Diplomacy under pressure", "Music for night observing"].map((l) => <p key={l} className="py-1">{l}</p>)}
            <h2 className="mt-4 border-b border-[#456]">Ratings</h2>
            <div className="mt-2 flex h-20 items-end gap-1">
              {[1, 2, 3, 4, 5].map((n) => <span key={n} title={`${n} stars`} className="flex-1 bg-[#456]" style={{ height: `${4 + (films.filter((f) => Math.ceil(f.rating) === n).length / films.length) * 96}%` }} />)}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
