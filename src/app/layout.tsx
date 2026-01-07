import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gourmet Kinetic | Taste the Future",
  description: "Where culinary innovation meets timeless tradition. An experience crafted for those who seek the extraordinary.",
  keywords: ["fine dining", "gourmet", "culinary experience", "restaurant"],
  openGraph: {
    title: "Gourmet Kinetic | Taste the Future",
    description: "Where culinary innovation meets timeless tradition.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="font-kinetic antialiased">
        {children}
      </body>
    </html>
  );
}
