import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Loader from "@/components/Loader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Perihelion | Priscilla Natallina Gunadi",
  description: "Student researcher and engineer exploring the sky, the sea and the rules we share.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Loader />
        {children}
      </body>
    </html>
  );
}