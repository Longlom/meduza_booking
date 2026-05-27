import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meduza — Booking",
  description: "Book a table at Meduza."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

