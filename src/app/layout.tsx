import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KSI – YouTuber · Rapper · Boxer · Entrepreneur",
  description:
    "KSI – Olajide 'JJ' Olatunji. British YouTuber, rapper, boxer, and entrepreneur. Explore his music, boxing career, business empire including Prime Hydration, Misfits Boxing, and more.",
  keywords:
    "KSI, JJ Olatunji, YouTuber, rapper, boxer, Sidemen, Prime Hydration, Misfits Boxing, All Over the Place, Thick of It",
  openGraph: {
    title: "KSI – YouTuber · Rapper · Boxer · Entrepreneur",
    description: "Discover everything about KSI – music, boxing, business, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Bebas+Neue&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
