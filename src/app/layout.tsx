import type { Metadata } from "next";
import { playfair, dmSans, jetbrainsMono } from "@/lib/fonts";
import { Navbar } from "@/components/organisms/Navbar";
import { Footer } from "@/components/organisms/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premura | Performance-Driven Lead Generation for Solar & Roofing",
  description:
    "Stop buying leads. Start booking jobs. Premura delivers qualified homeowners ready to buy for solar and roofing companies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-body bg-offwhite text-navy-900 antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
