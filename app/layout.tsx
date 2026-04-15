import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Prashant Ranjan — AI Product Manager",
  description:
    "AI-first Product Manager with 6 years of experience across edtech, robotics, and digital platforms. Building AI-powered recommendations, learner copilots, chatbots, and analytics systems that improve engagement, conversion, and revenue.",
  keywords: [
    "AI Product Manager",
    "Product Management",
    "AI Strategy",
    "LLM",
    "Agent Systems",
    "Edtech",
  ],
  authors: [{ name: "Prashant Ranjan" }],
  openGraph: {
    title: "Prashant Ranjan — AI Product Manager",
    description:
      "Building AI-powered products, agent systems, and intelligent learner experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
