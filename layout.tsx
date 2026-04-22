import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AlbaRoute Food",
  description:
    "Restaurant directory and food discovery platform for Albania with bilingual pages, food posts, pricing, profiles, and admin control.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
