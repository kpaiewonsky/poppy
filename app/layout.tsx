import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Poppy | Sales alerts for the stores you actually love",
  description: "Choose the stores you care about and get alerted before the sale hits.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
