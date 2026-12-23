import Link from "next/link";
import { projects } from "@/data/projects";

export default function Library() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-4xl">Library</h1>
      {projects.map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="mt-4 block rounded border border-signal p-4">
          <h2 className="text-2xl">{p.title}</h2>
          <p>{p.summary}</p>
        </Link>
      ))}
    </main>
  );
}