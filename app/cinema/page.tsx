"use client";
import Link from "next/link";
import { useState } from "react";

const FILM_ID = ""; // put your YouTube video ID between the quotes

export default function Cinema() {
  const [step, setStep] = useState<"ticket" | "seat" | "film">("ticket");
  const [name, setName] = useState("");
  const [seat, setSeat] = useState(0);
  const [open, setOpen] = useState(false);

  const sit = (n: number) => {
    setSeat(n);
    setStep("film");
    setTimeout(() => setOpen(true), 500);
  };

  return (
    <main className="mx-auto max-w-2xl p-6 text-center">
      <Link href="/" className="underline">Back to orbit</Link>
      <h1 className="mt-6 text-4xl">Cinema</h1>

      {step === "ticket" && (
        <div className="mt-8 rounded border-2 border-dashed border-signal p-6">
          <p className="text-signal">ADMIT ONE</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
            placeholder="Your name"
            aria-label="Your name"
            className="mt-4 rounded bg-cream p-2 text-navy"
          />
          <button onClick={() => setStep("seat")} className="ml-2 rounded bg-signal px-4 py-2 text-navy">
            Print ticket
          </button>
        </div>
      )}

      {step === "seat" && (
        <>
          <p className="mt-8">Screen this way ↑ Pick a seat.</p>
          <div className="mx-auto mt-4 grid max-w-xs grid-cols-6 gap-2">
            {Array.from({ length: 24 }, (_, i) => (
              <button key={i} onClick={() => sit(i + 1)} className="rounded-t-lg bg-[#5B6C99] py-2 text-xs hover:bg-signal">
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}

      {step === "film" && (
        <>
          <p className="mt-6">Enjoy the show{name && `, ${name}`}. Seat {seat}.</p>
          <div className="relative mt-4 aspect-video overflow-hidden bg-black">
            {FILM_ID ? (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${FILM_ID}`}
                title="My film"
                allowFullScreen
              />
            ) : (
              <p className="grid h-full place-content-center">Premiere coming soon</p>
            )}
            <div className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[#7A1F2B] transition-transform duration-[2000ms] ${open ? "-translate-x-full" : ""}`} />
            <div className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#7A1F2B] transition-transform duration-[2000ms] ${open ? "translate-x-full" : ""}`} />
          </div>
        </>
      )}
    </main>
  );
}