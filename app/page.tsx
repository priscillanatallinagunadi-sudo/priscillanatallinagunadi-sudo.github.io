import Link from "next/link";
import Orbit from "@/components/Orbit";
import { worlds } from "@/data/worlds";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl p-6 text-center">
      <h1 className="text-4xl">Priscilla Natallina Gunadi</h1>
      <p className="mt-2 text-signal">Student researcher and engineer exploring the sky, the sea and the rules we share.</p>
      <Orbit />
      <nav className="flex flex-wrap justify-center gap-4">
        {worlds.map((w) => (
          <Link key={w.slug} href={`/worlds/${w.slug}`} className="underline">{w.name}</Link>
        ))}
        <Link href="/library" className="underline">Library</Link>
        <Link href="/screening-room" className="underline">Screening Room</Link>
        <Link href="/cv" className="underline">Flight Log</Link>
        <Link href="/listening-deck" className="underline">Listening Deck</Link>
        <Link href="/cinema" className="underline">Cinema</Link>
        <Link href="/contact" className="underline">Contact</Link>
      </nav>
    </main>
  );
}