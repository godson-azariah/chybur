import { Geist, Geist_Mono } from "next/font/google";
import Reveal from "@/components/Reveal";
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
  // Inner pages set their own title, e.g. "Services" becomes "Services | Chybur".
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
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
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        {/* Without JavaScript the reveal never runs, so show everything */}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        {children}
        <Reveal />
      </body>
    </html>
  );
}
