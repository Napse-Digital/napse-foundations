import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Napse Creative Studio — Campaign Operations",
  description: "Campaign briefing, visual direction, batch image generation, asset review and export for Napse.",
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
