import type { Metadata } from "next";
import { Geist } from "next/font/google";
import type React from "react";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Manasa Lakshmi Bokka - EEE Student & Tech Enthusiast",
  description:
    "Electrical and Electronics Engineering student specialized in Embedded Systems, IoT, and Data Analytics.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
