"use client";
import Link from "next/link";
import { useState } from "react";

const EMAIL = "priscillanatallinagunad@gmail.com";

export default function Contact() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const send = () => {
    setSent(true);
    window.location.href = `mailto:${EMAIL}?subject=Transmission from Perihelion&body=${encodeURIComponent(message)}`;
  };

  return (
    <main className="mx-auto max-w-xl p-6 text-center">
      <Link href="/" className="underline">Back to orbit</Link>
      <h1 className="mt-6 text-4xl">Transmission</h1>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={1000}
        rows={6}
        aria-label="Your message"
        placeholder="Write your message"
        className="mt-6 w-full rounded bg-cream p-3 text-navy"
      />
      <div className="mt-4 flex h-10 items-center justify-center gap-1" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => (
          <span key={i} className={`w-1 rounded bg-signal ${sent ? "animate-pulse" : ""}`} style={{ height: `${20 + ((i * 37) % 80)}%`, animationDelay: `${i * 0.05}s` }} />
        ))}
      </div>
      <button onClick={send} disabled={!message.trim()} className="mt-4 rounded bg-signal px-6 py-3 text-navy disabled:opacity-50">
        Send transmission
      </button>
      {sent && <p className="mt-3">Your email app should open. Press send there to finish.</p>}
      <p className="mt-6 text-sm">Or write to {EMAIL}</p>
    </main>
  );
}