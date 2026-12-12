import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";

// Sans and mono preload only latin; latin-ext (š, ć, …) loads on demand via unicode-range.
// The serif also preloads latin-ext: with display "optional" a late file would leave š/ć in the fallback.

export const serif = Newsreader({
  subsets: ["latin", "latin-ext"],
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
