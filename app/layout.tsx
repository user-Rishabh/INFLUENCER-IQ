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
          enableSystem
          disableTransitionOnChange
        >
          <ChannelProvider>
            {children}
          </ChannelProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
