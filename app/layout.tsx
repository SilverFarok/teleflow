import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Telegram AI Assistant Admin",
  description: "MVP admin panel for a Telegram AI assistant."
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
