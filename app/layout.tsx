import type { Metadata, Viewport } from "next";
import { Anybody, Doto, Geist, Geist_Mono } from "next/font/google";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import { LangProvider } from "@/lib/lang";
import "./globals.css";

const anybody = Anybody({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-anybody",
  display: "swap",
});
const doto = Doto({ subsets: ["latin", "latin-ext"], variable: "--font-doto", display: "swap" });
const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-geist-mono", display: "swap" });

const title = "Łukasz Kobierecki · UX/UI & Web Designer";
const description =
  "UX/UI & Web Designer z Warszawy. Projektuję strony i interfejsy w Figmie, a potem sam je wdrażam. Case studies: problem, decyzje, kod i liczby.";

export const metadata: Metadata = {
  metadataBase: new URL("https://lukasz-kobierecki.pages.dev"),
  title,
  description,
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: {
    title,
    description,
    url: "https://lukasz-kobierecki.pages.dev",
    siteName: "Łukasz Kobierecki",
    locale: "pl_PL",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ecebe7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${anybody.variable} ${geist.variable} ${geistMono.variable} ${doto.variable}`}>
      <body>
        <LangProvider>
          <SmoothScroll />
          <Nav />
          {children}
          <Cursor />
        </LangProvider>
      </body>
    </html>
  );
}
