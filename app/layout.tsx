import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import Loader from "@/components/Loader";
import Space from "@/components/Space";
import "./globals.css";
import "./effects.css";

const serif = Fraunces({ variable: "--serif", subsets: ["latin"] });
const sans = Nunito({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Perihelion | Priscilla Natallina Gunadi",
  description: "Student researcher and engineer exploring the sky and the sea.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={serif.variable}>
      <body className={`${sans.className} antialiased`}>
        <Space />
        <Loader />
        {children}
      </body>
    </html>
  );
}
