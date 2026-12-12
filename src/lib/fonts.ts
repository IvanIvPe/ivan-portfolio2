import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";

// Only the latin subset is preloaded; latin-ext (š, ć, …) loads on demand via unicode-range.

export const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal"],
  variable: "--font-newsreader",
  // "optional" keeps the large headline from re-rendering late (LCP); first slow visits may show the fallback serif.
  display: "optional",
});

export const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-sans",
  display: "swap",
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

export const fontVariables = `${serif.variable} ${sans.variable} ${mono.variable}`;
