import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Best Apartments Prices",
  description: "Compare apartment prices and find your perfect stay.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
