<<<<<<< HEAD
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "InfluencerIQ - Manage Your Creator Business",
  description: "The ultimate platform for influencers to manage deals, earnings, and growth.",
};

import { ThemeProvider } from "@/components/theme-provider";
import { BackgroundEffect } from "@/components/background-effect";
import { ChannelProvider } from "@/lib/context/ChannelContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${outfit.variable} font-outfit antialiased bg-background text-foreground transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
=======
import { Inter } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { ChannelProvider } from "@/lib/context/ChannelContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "InfluencerIQ — Brand Deal OS for Creators",
  description:
    "Manage 10–15 brand deals across YouTube, Instagram & Twitter. Kanban board, health scores, revenue forecasts — all in one premium creator OS.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground transition-colors duration-300`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
>>>>>>> master
          enableSystem
          disableTransitionOnChange
        >
          <ChannelProvider>
<<<<<<< HEAD
            <BackgroundEffect />
=======
>>>>>>> master
            {children}
          </ChannelProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
