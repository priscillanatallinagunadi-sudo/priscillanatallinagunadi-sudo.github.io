import type { Metadata } from "next";
import { Emilys_Candy, Instrument_Serif, Style_Script } from "next/font/google";
import Loader from "@/components/Loader";
import Space from "@/components/Space";
import "./globals.css";
import "./effects.css";
import "./home.css";
import "./extras.css";
import "./vintage.css";
import "./scrap.css";
import Eggs from "@/components/Eggs";

const serif = Style_Script({ variable: "--serif", weight: "400", subsets: ["latin"] });
const curly = Emilys_Candy({ variable: "--curly", weight: "400", subsets: ["latin"] });
const body = Instrument_Serif({ weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Perihelion | Priscilla Natallina Gunadi",
  description: "Student researcher and engineer exploring the sky and the sea.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${curly.variable}`}>
      <body className={`${body.className} antialiased`}>
        <Space />
        <Eggs />
        <Loader />
        {children}
      </body>
    </html>
  );
}
