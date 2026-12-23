import type { Metadata } from "next";
import { Delius, Sue_Ellen_Francisco } from "next/font/google";
import Loader from "@/components/Loader";
import Space from "@/components/Space";
import "./globals.css";
import "./effects.css";
import "./home.css";
import "./extras.css";

const serif = Sue_Ellen_Francisco({ variable: "--serif", weight: "400", subsets: ["latin"] });
const body = Delius({ weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Perihelion | Priscilla Natallina Gunadi",
  description: "Student researcher and engineer exploring the sky and the sea.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={serif.variable}>
      <body className={`${body.className} antialiased`}>
        <Space />
        <Loader />
        {children}
      </body>
    </html>
  );
}
