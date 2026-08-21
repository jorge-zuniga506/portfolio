import type { Metadata } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-grotesk",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--ff-instrument",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--ff-mono",
});

export const metadata: Metadata = {
  title: "Jorge Luis Zuñiga Blanco — Full-Stack Developer",
  description:
    "Full-Stack Developer building scalable web platforms and automating business processes with JavaScript, Python, React, Next.js and Node.js. Based in San José, Costa Rica.",
  keywords: [
    "Full-Stack Developer",
    "React",
    "Next.js",
    "Python",
    "Django",
    "Node.js",
    "PostgreSQL",
    "Portfolio",
  ],
  authors: [{ name: "Jorge Luis Zuñiga Blanco" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
