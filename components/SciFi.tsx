"use client";
import { useState } from "react";

const cases = [
  { book: "The World Set Free (1914)", fiction: "H. G. Wells imagines atomic bombs, followed by a world government.", reality: "Atomic bombs were used in 1945, and the UN was founded that year, though it is not a world government.", view: "Write your view here." },
  { book: "Brave New World (1932)", fiction: "A state engineers its citizens and keeps them content with pleasure.", reality: "Genetic technology and attention-grabbing media are now subjects of public debate.", view: "Write your view here." },
  { book: "Nineteen Eighty-Four (1949)", fiction: "A government watches people through their screens.", reality: "In 2013, leaked documents revealed large-scale government surveillance programmes.", view: "Write your view here." },
];

export default function SciFi() {
  const [votes, setVotes] = useState<Record<string, string>>({});

  return (
    <section className="mt-8">
      <h2 className="text-2xl text-signal">Did science fiction see it coming?</h2>
      {cases.map((c) => (
        <article key={c.book} className="mt-4 rounded bg-cream p-5 text-navy">
          <h3 className="text-xl">{c.book}</h3>
          <p className="mt-2"><b>Fiction:</b> {c.fiction}</p>
          <p className="mt-2"><b>Reality:</b> {c.reality}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Predicted the government", "Only caught the mood"].map((choice) => (
              <button
                key={choice}
                onClick={() => setVotes({ ...votes, [c.book]: choice })}
                aria-pressed={votes[c.book] === choice}
                className={`rounded border border-navy px-3 py-2 ${votes[c.book] === choice ? "bg-signal" : ""}`}
              >
                {choice}
              </button>
            ))}
          </div>
          {votes[c.book] && <p className="mt-3"><b>My view:</b> {c.view}</p>}
        </article>
      ))}
    </section>
  );
}
