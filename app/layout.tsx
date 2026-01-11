import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UI Factory",
  description: "UI Factory Application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

