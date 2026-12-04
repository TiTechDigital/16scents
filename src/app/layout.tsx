import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import AppShell from "./AppShell";
import { ClientProviders } from "@/components/ClientProviders";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq" className={playfair.className}>
      <body className="bg-white">
        <ClientProviders>
          <AppShell>{children}</AppShell>
        </ClientProviders>
      </body>
    </html>
  );
}
