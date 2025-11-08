import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nodi Verse - Lead Research Agent",
  description: "Premium brand research and collaboration opportunities for Nodi Verse",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
