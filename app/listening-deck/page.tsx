"use client";
import Link from "next/link";
import { useRef, useState } from "react";

const tracks = [
  { title: "1st Place, IGMF Piano", album: "International", year: 2021, file: "/audio/piano.mp3" },
  { title: "Diamond Award, INFP Piano", album: "Piano", year: 2024, file: "/audio/piano.mp3" },
  { title: "Gold, Rhapsody Piano", album: "Piano", year: 2025, file: "/audio/piano.mp3" },
  { title: "Finalist, Sound of Asia", album: "Music", year: 2025, file: "/audio/guitar.mp3" },
  { title: "Silver, Penabur Choir Festival", album: "Choir", year: 2026, file: "/audio/choir.mp3" },
  { title: "National Youth Honor Band", album: "Band", year: 2026, file: "/audio/guitar.mp3" },
];

export default function ListeningDeck() {
  const [n, setN] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const t = tracks[n];
  const go = (i: number) => { setN((i + tracks.length) % tracks.length); setPlaying(false); setTime(0); setLength(0); };
  const toggle = () => { if (playing) audio.current?.pause(); else audio.current?.play().catch(() => {}); };
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  return (
    <main className="min-h-dvh bg-[#121212] p-4 text-[#b3b3b3]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="underline">Back to orbit</Link>
        <header className="mt-4 flex items-end gap-4 rounded-t-lg p-5" style={{ background: "linear-gradient(#5a3a22,#1d1510)" }}>
          <div className="grid h-32 w-32 shrink-0 place-content-center bg-signal text-5xl text-[#121212] shadow-2xl">♪</div>
          <div><p>Public playlist</p><h1 className="text-4xl text-white">Music achievements</h1><p>Priscilla, {tracks.length} songs</p></div>
        </header>
        <button onClick={() => go(0)} aria-label="Play playlist" className="my-4 h-14 w-14 rounded-full bg-[#1ed760] text-xl text-black">▶</button>
        {tracks.map((x, i) => (
          <button key={x.title} onClick={() => go(i)} className="grid w-full grid-cols-[2rem_1fr_6rem_3rem] rounded p-3 text-left hover:bg-[#ffffff1a]">
            <span>{i + 1}</span><span className={n === i ? "text-[#1ed760]" : "text-white"}>{x.title}</span><span>{x.album}</span><span>{x.year}</span>
          </button>
        ))}
      </div>
      {t && (
        <div role="dialog" aria-label="Music player" className="fixed inset-0 z-40 grid place-content-center bg-black/75 p-4">
          <div className="fly grid w-[min(92vw,620px)] items-center gap-5 rounded-[2.5rem] bg-[#838081] p-6 text-white sm:grid-cols-2">
            <div className="grid aspect-square place-content-center rounded-3xl bg-black p-4 text-center"><p className="text-6xl">♫</p><p>{t.title}</p></div>
            <div className="text-center">
              <audio key={n} ref={audio} src={t.file} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setLength(e.currentTarget.duration)} />
              <input type="range" aria-label="Position" min={0} max={length || 1} value={time} onChange={(e) => { if (audio.current) audio.current.currentTime = Number(e.target.value); }} className="w-full accent-white" />
              <p className="flex justify-between text-xs"><span>{clock(time)}</span><span>{clock(length)}</span></p>
              <div className="my-4 flex justify-around text-3xl">
                <button onClick={() => go(n - 1)} aria-label="Previous">⏮</button>
                <button onClick={toggle} aria-label={playing ? "Pause" : "Play"}>{playing ? "⏸" : "▶"}</button>
                <button onClick={() => go(n + 1)} aria-label="Next">⏭</button>
              </div>
              <input type="range" aria-label="Volume" min={0} max={1} step={0.05} defaultValue={0.8} onChange={(e) => { if (audio.current) audio.current.volume = Number(e.target.value); }} className="w-full accent-white" />
              <button onClick={() => { setN(-1); setPlaying(false); }} className="mt-4 underline">Close player</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
