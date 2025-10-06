import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import { cn } from "@/lib/utils/cn";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

const appUrl = process.env["NEXT_PUBLIC_APP_URL"] ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    default: "ShiftSync",
    template: "%s • ShiftSync",
  },
  description:
    "Coordinate rosters, surface mutual free time, and plan meaningful moments together.",
  applicationName: "ShiftSync",
  metadataBase: new URL(appUrl),
  manifest: "/manifest.webmanifest",
  icons: "/favicon.ico",
  themeColor: "#312e81",
  viewport: {
    width: "device-width",
    height: "device-height",
    initialScale: 1,
    viewportFit: "cover",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-slate-950">
      <body className={cn("min-h-screen bg-slate-950 text-slate-50 antialiased", inter.className)}>
        {children}
      </body>
    </html>
  );
}
