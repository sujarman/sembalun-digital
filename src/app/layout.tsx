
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

const siteUrl = "https://sembalun-digital.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Sembalun Digital | Jasa Pembuatan Website Profesional",
    template: "%s | Sembalun Digital",
  },

  description:
    "Sembalun Digital menyediakan jasa pembuatan website profesional untuk bisnis, villa, hotel, wisata, travel, dan usaha lokal di Sembalun dan Lombok.",

  applicationName: "Sembalun Digital",

  keywords: [
    "Sembalun Digital",
    "jasa pembuatan website Lombok",
    "jasa website Sembalun",
    "website bisnis Lombok",
    "website villa dan hotel",
    "website travel dan wisata",
    "jasa web developer Lombok",
  ],

  authors: [{ name: "Sembalun Digital" }],
  creator: "Sembalun Digital",
  publisher: "Sembalun Digital",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Sembalun Digital",
    title: "Sembalun Digital | Solusi Digital Bisnis",
    description:
      "Bangun identitas bisnis profesional melalui website modern bersama Sembalun Digital.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sembalun Digital | Jasa Pembuatan Website",
    description:
      "Solusi digital bisnis untuk usaha, villa, hotel, dan wisata di Lombok.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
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
