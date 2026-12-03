import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ferchitp.github.io"),
  title: "Cinthia Terceros | Software Engineering & AI",
  description:
    "Cinthia Terceros, Virginia Tech computer science senior. Selected work in software engineering, trustworthy AI, and undergraduate research.",
  openGraph: {
    title: "Cinthia Terceros | Software Engineering & AI",
    description: "Independent AI research and selected engineering projects.",
    images: [
      {
        url: "/social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Cinthia Terceros portfolio",
      },
    ],
    type: "website",
  },
  icons: { icon: "/mark.svg" },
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
