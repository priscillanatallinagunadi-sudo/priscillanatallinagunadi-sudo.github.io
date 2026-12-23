import BlackHole from "@/components/BlackHole";
import Mangrove from "@/components/Mangrove";
import SciFi from "@/components/SciFi";
import Studio from "@/components/Studio";
import Workshop from "@/components/Workshop";
import Link from "next/link";
import { notFound } from "next/navigation";
import { worlds } from "@/data/worlds";

export function generateStaticParams() {
  return worlds.map((w) => ({ slug: w.slug }));
}

export default async function World({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const world = worlds.find((w) => w.slug === slug);
  if (!world) notFound();
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/" className="underline">Back to orbit</Link>
      <h1 className="mt-6 text-4xl" style={{ color: world.color }}>{world.name}</h1>
      <p className="mt-4">{world.text}</p>
      {slug === "observatory" && <BlackHole />}
      {slug === "workshop" && <Workshop />}
      {slug === "pale-blue-dot" && <Mangrove />}
      {slug === "treaty-table" && <SciFi />}
      {slug === "studio" && <Studio />}
    </main>
  );
}