import Link from "next/link";

const doors = [["Screening Room", "/screening-room", "What I watch"], ["Listening Deck", "/listening-deck", "What I play"], ["Cinema", "/cinema", "What I make"], ["Library", "/library", "What I build"]];

export default function Studio() {
  return (
    <div className="mt-8 divide-y divide-[#B9A7FF55] border-y border-[#B9A7FF55]">
      {doors.map(([name, href, text]) => (
        <Link key={href} href={href} className="flex items-baseline justify-between gap-4 px-2 py-5 hover:bg-[#B9A7FF22]">
          <span className="text-2xl">{name}</span><span>{text}</span>
        </Link>
      ))}
    </div>
  );
}
