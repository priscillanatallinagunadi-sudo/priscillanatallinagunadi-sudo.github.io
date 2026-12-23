import Link from "next/link";

export default function Home() {
  return (
    <main className="grid min-h-screen place-content-center p-6 text-center">
      <h1 className="text-5xl">Priscilla Natallina Gunadi</h1>
      <p className="mt-4 text-signal">Student researcher and engineer exploring the sky, the sea and the rules we share.</p>
      <Link href="/library" className="mt-8 justify-self-center rounded border border-signal px-6 py-3">
        Enter the Library
      </Link>
      <Link href="/cv" className="mt-4 justify-self-center underline">
        View my Flight Log
      </Link>
    </main>
  );
}