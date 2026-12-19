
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
  metadataBase: new URL("https://sembalundigital.com"),
  title: {
    default: "Sembalun Digital | Jasa Pembuatan Website Lombok",
    template: "%s | Sembalun Digital",
  },
  description:
    "Sembalun Digital menyediakan jasa pembuatan website profesional untuk bisnis, villa, hotel, wisata, dan usaha lokal di Sembalun dan Lombok.",
  keywords: [
    "jasa pembuatan website Lombok",
    "jasa website Sembalun",
    "website bisnis Lombok",
    "website villa dan hotel",
    "website travel dan wisata",
    "Sembalun Digital",
  ],
  authors: [{ name: "Sembalun Digital" }],
  creator: "Sembalun Digital",
  openGraph: {
    title: "Sembalun Digital | Jasa Pembuatan Website Lombok",
    description:
      "Solusi digital bisnis. Bangun identitas bisnis profesional melalui website modern.",
    siteName: "Sembalun Digital",
    locale: "id_ID",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
