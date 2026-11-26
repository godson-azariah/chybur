import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  ...(site.url && { metadataBase: new URL(site.url) }),
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    ...(site.url && { url: "/" }),
    siteName: site.name,
    type: "website",
  },
};

export const viewport = {
  themeColor: "#030807",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
