import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ein Jahr in Bildern",
  description: "Eine persönliche Jahrespräsentation",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
