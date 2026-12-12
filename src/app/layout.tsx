import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { SkipLink } from "@/components/layout/SkipLink";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { profile } from "@/content/profile";
import { fontVariables } from "@/lib/fonts";
import { sharedOpenGraph, site } from "@/lib/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, Frontend Developer`, template: `%s · ${site.name}` },
  description: profile.headline,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    ...sharedOpenGraph,
    url: site.url,
    title: `${site.name}, Frontend Developer`,
    description: profile.headline,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <JsonLd />
        <ThemeProvider>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
