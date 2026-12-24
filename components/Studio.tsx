import Link from "next/link";

const rooms = [
  ["Screening Room", "/screening-room", "jupitermap"], ["Listening Deck", "/listening-deck", "marsmap1k"],
  ["The Picture House", "/cinema", "sunmap"], ["The Library", "/library", "earthmap1k"],
] as const;

export default function Studio() {
  return (
    <div className="relative left-1/2 mt-8 grid w-[min(94vw,960px)] -translate-x-1/2 gap-12 sm:grid-cols-2">
      {rooms.map(([name, href, key]) => (
        <Link key={href} href={href} className="card">
          <span className="cover" style={{ backgroundImage: `url(/photos/${href.slice(1)}.jpg), url(/art/${key}.jpg)` }} />
          <span className="script">{name}</span>
        </Link>
      ))}
    </div>
  );
}
