import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gjej parfumin | 16scents",
  description: "Tri pyetje të shkurtra dhe parfumet 16scents që ju përshtaten.",
};

export default function FinderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
