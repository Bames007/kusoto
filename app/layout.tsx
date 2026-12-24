import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kusoto Residence — A Private Address in Abuja",
  description:
    "A considered residence in Abuja for short stays, slow mornings and long evenings. Reserve directly by call or WhatsApp.",
  openGraph: {
    title: "Kusoto Residence — Abuja",
    description:
      "A private residence in Abuja. Reserve directly by call or WhatsApp.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="bg-ivory font-body text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
