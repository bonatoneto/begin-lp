import type { Metadata } from "next";
import { Red_Hat_Display } from "next/font/google";
import "./globals.css";
import { SliceZone } from "@prismicio/react";
import HeaderMenu from "@/slices/HeaderMenu";
import Footer from "./components/footer";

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
  const headerComponent = {
    header_menu: HeaderMenu,
  };

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico?v=2" />
      </head>
      <body className={`${redHatDisplay.className}`}>
        <SliceZone components={headerComponent} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
