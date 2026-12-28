import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "~/components/navigation";
import { SiteNowPlaying } from "~/components/site-now-playing";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// We're totally SEO optimized
export const metadata: Metadata = {
  title: "Autumn's Cubbyhole",
  description: "Personal site and blog.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-900 text-slate-100 min-h-screen`}
      >
        <Navigation />
        <main className="pt-16">{children}</main>
        <SiteNowPlaying />
      </body>
    </html>
  );
}
