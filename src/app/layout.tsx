import type { Metadata } from "next";
import {
  Bebas_Neue,
  Geist,
  Geist_Mono,
  Playfair_Display,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  weight: ["600", "700"],
  variable: "--font-accent",
  subsets: ["latin"],
});

const dxRuiga = localFont({
  src: "../../public/fonts/DxRuiga-SemiBold.otf",
  variable: "--font-ruiga",
  display: "swap",
  weight: "600",
  style: "normal",
});

export const metadata: Metadata = {
  title: "Artivate Digital",
  description: "Artivate Digital — music distribution and monetization.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${playfairDisplay.variable} ${dxRuiga.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
