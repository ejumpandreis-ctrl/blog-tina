import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog Tina",
  description: "Blog creat cu Next.js și TinaCMS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
