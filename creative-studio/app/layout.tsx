import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Napse Creative Studio",
  description: "A creative production system for Napse — brand direction, image generation and asset library.",
  applicationName: "Napse Creative Studio",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
