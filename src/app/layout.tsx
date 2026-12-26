import type { Metadata } from "next";
import {
  Allison,
  Belleza,
  EB_Garamond,
  Familjen_Grotesk,
} from "next/font/google";
import "./globals.css";
import AppShell from "./AppShell";
import { ClientProviders } from "@/components/ClientProviders";

// The one typeface the site is set in.
const sans = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-sans" });

// These only print names on the bottle labels, matching the real lettering.
const labelScript = Allison({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-label-script",
});
const labelCaps = Belleza({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-label-caps",
});
const labelSerif = EB_Garamond({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-label-serif",
});

export const metadata: Metadata = {
  title: "16scents | Vetrinë parfumesh",
  description:
    "16scents. Një vetrinë e përzgjedhur parfumesh me aroma firmë për të dhe për të.",
  keywords: "parfum, aroma, luks, minimal, 16scents, vetrinë",
  openGraph: {
    title: "16scents | Vetrinë parfumesh",
    description: "Një vetrinë parfumesh e përzgjedhur nga 16scents",
  },
};

// The home page opening plays once per visit. This runs before first paint so
// returning visitors never see a flash of it.
const introScript = `try{if(sessionStorage.getItem("intro"))document.documentElement.dataset.intro="done";else if(location.pathname==="/")sessionStorage.setItem("intro","1")}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="sq"
      className={`${sans.variable} ${labelScript.variable} ${labelCaps.variable} ${labelSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <ClientProviders>
          <AppShell>{children}</AppShell>
        </ClientProviders>
      </body>
    </html>
  );
}
