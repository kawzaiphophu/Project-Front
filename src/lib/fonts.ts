import { Geist, Geist_Mono, IBM_Plex_Sans_Thai } from "next/font/google";

export const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
export const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Geist has no Thai glyphs; the browser falls back to this for Thai text in either language.
export const thai = IBM_Plex_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai"],
  weight: ["400", "500", "600", "700"],
});

export const fontVars = `${geistSans.variable} ${geistMono.variable} ${thai.variable}`;
