import Link from "next/link";

const doors = [
  { name: "Screening Room", href: "/screening-room", text: "What I watch" },
  { name: "Listening Deck", href: "/listening-deck", text: "What I play" },
  { name: "Cinema", href: "/cinema", text: "What I make" },
  { name: "Library", href: "/library", text: "What I write and build" },
];

export default function Studio() {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4">
      {doors.map((d) => (
        <Link key={d.href} href={d.href} className="flex h-48 flex-col items-center justify-center rounded-t-full border-4 border-[#B9A7FF] bg-[#0E1730] p-3 text-center transition hover:scale-105">
          <span className="text-xl">{d.name}</span>
          <span className="mt-2 text-sm">{d.text}</span>
        </Link>
      ))}
    </div>
  );
}