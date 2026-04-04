import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AItools India – Best AI Tools with INR Pricing",
  description: "India's first AI tools directory. Curated AI tools with real Indian Rupee pricing. Updated weekly.",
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
