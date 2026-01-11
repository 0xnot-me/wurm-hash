import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wurm Decryptor — Recover Your Wurm Online Password",
  description: "Decrypt your Wurm Online password.txt file. Open source, runs entirely in your browser. Credits to tyrone.zone.",
  keywords: ["Wurm Online", "password", "decrypt", "hash", "recovery", "wurm"],
  authors: [{ name: "tyrone.zone" }],
  openGraph: {
    title: "Wurm Decryptor",
    description: "Decrypt your Wurm Online password.txt file. Open source, runs entirely in your browser.",
    type: "website",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💾</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
