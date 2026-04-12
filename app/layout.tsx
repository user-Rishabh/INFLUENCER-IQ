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
          enableSystem
          disableTransitionOnChange
        >
          <ChannelProvider>
            <BackgroundEffect />
            {children}
          </ChannelProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
