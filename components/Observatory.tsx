import BlackHole from "@/components/BlackHole";

const log = [["Black holes", "Self-directed study with a Python orbit simulation."], ["Copernicus", "Silver in Physics and Astronomy, 2026."], ["Next target", "Room for a future astronomy or aerospace project."]];

export default function Observatory() {
  return (
    <>
      <h2 className="mt-8 text-2xl">Your mission</h2>
      <p>Make one orbit circle, one escape and one fall into the black hole.</p>
      <BlackHole />
      <h2 className="mt-8 text-2xl">Observation log</h2>
      {log.map(([t, d]) => <p key={t} className="mt-3 border-l-4 border-signal pl-3"><b className="block">{t}</b>{d}</p>)}
    </>
  );
}
