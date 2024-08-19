import type { Metadata } from "next";
import { Inter, Red_Hat_Display } from "next/font/google";
import "./globals.css";
import Header from "./components/header";

const redHatDisplay = Red_Hat_Display({ subsets: ["latin"], weight: ["400", "500", "700", "900"] });

export const metadata: Metadata = {
  title: "Begin",
  description: "Descubra como reduzir o desperdício e aumentar o sabor dos seus drinks para obter mais lucro com a Begin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico?v=2" />
      </head>
      <body className={`${redHatDisplay.className}`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
