"use client";
import { useState, type FormEvent } from "react";

// Paste the access key from web3forms.com between the quotes
const KEY = "";

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, access_key: KEY, subject: "A letter from Perihelion" }),
      });
      setState((await res.json()).success ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  const field = "w-full border-b-2 border-dashed border-[#8a6a3a] bg-transparent p-2";
  return (
    <main className="mx-auto max-w-lg px-4 py-24">
      <h1 className="text-center text-6xl">Send me a letter</h1>
      {state === "sent" ? (
        <div className="text-center"><p className="flyaway text-8xl" aria-hidden="true">✉️</p><p role="status">Your letter is on its way. Thank you!</p></div>
      ) : (
        <form onSubmit={send} className="letter mt-6">
          <span className="stamp" aria-hidden="true">✶<br />orbit post</span>
          <label className="block">Your name<input name="name" required maxLength={60} className={field} /></label>
          <label className="mt-4 block">Your email<input name="email" type="email" required className={field} /></label>
          <label className="mt-4 block">Your message<textarea name="message" required rows={5} maxLength={1000} className={field} /></label>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />
          <button disabled={!KEY || state === "sending"} className="seal">{state === "sending" ? "Sending…" : "Seal and send"}</button>
          {!KEY && <p>The mailbox is not connected yet.</p>}
          {state === "failed" && <p role="alert">That didn’t send. Please try again.</p>}
        </form>
      )}
    </main>
  );
}
