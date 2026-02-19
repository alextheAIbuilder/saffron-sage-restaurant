import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saffron & Sage — A Culinary Sanctuary",
  description:
    "An intimate fine dining experience where ancient spice routes meet modern artistry. Located in the heart of the city, Saffron & Sage redefines upscale cuisine.",
  keywords: [
    "fine dining",
    "upscale restaurant",
    "Saffron and Sage",
    "tasting menu",
    "reservation",
  ],
  openGraph: {
    title: "Saffron & Sage — A Culinary Sanctuary",
    description:
      "An intimate fine dining experience where ancient spice routes meet modern artistry.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
        width: 1200,
        height: 630,
      },
    ],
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain-overlay antialiased">{children}</body>
    </html>
  );
}
