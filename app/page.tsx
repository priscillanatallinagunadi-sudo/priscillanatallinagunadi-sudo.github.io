import Link from "next/link";
import Envelope from "@/components/Envelope";
import SolarSystem from "@/components/SolarSystem";

export default function Home() {
  return (
    <main>
      <SolarSystem />
      <Envelope />
      <Link href="/newspaper" className="folded corner right-4"><b>The Perihelion Post</b><span>Extra! Read all about it</span></Link>
    </main>
  );
}
