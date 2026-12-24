"use client";
import { useEffect, useState } from "react";

const EMAIL = "priscillanatallinagunadi@gmail.com";

export default function Contact() {
  const [next, setNext] = useState("");
  const [sent, setSent] = useState(false);
  useEffect(() => {
    setNext(`${location.origin}/contact?sent=1`);
    setSent(location.search.includes("sent=1"));
  }, []);
  const field = "w-full border-b-2 border-dashed border-[#8a6a3a] bg-transparent p-2";
  return (
    <main className="mx-auto max-w-lg px-4 py-24">
      <h1 className="text-center text-5xl">Send me a letter</h1>
      {sent ? (
        <p role="status" className="mt-8 text-center text-2xl">Your letter is on its way. Thank you!</p>
      ) : (
        <form action={`https://formsubmit.co/${EMAIL}`} method="POST" className="letter mt-6">
          <input type="hidden" name="_next" value={next} />
          <input type="hidden" name="_subject" value="A letter from Perihelion" />
          <input type="text" name="_honey" className="hidden" tabIndex={-1} />
          <label className="block">Your name<input name="name" required maxLength={60} className={field} /></label>
          <label className="mt-4 block">Your email<input name="email" type="email" required className={field} /></label>
          <label className="mt-4 block">Your message<textarea name="message" required rows={5} maxLength={1000} className={field} /></label>
          <button className="seal">Seal and send</button>
          <p className="mt-4 text-center text-base">Or <a className="underline" href={`mailto:${EMAIL}`}>email me directly</a></p>
        </form>
      )}
    </main>
  );
}
