import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-4xl">{project.title}</h1>
      <p className="mt-4">{project.summary}</p>
      <p className="mt-4">My role: {project.role}</p>
      <p className="mt-4 text-signal">Result: {project.result}</p>
    </main>
  );
}
