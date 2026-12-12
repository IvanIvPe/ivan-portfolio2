import { cacheLife } from "next/cache";

/**
 * Loads a Google font as TTF for ImageResponse, subset to the given text.
 * Runs at build time, the same source next/font uses for the page fonts.
 */
export async function loadGoogleFont(family: string, weight: number, text: string) {
  "use cache";
  cacheLife("max");
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const match = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
  if (!match?.[1]) throw new Error(`Could not load font ${family} ${weight}`);
  return (await fetch(match[1])).arrayBuffer();
}
