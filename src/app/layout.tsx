import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/header";

const inter = Inter({ subsets: ["latin"], weight: ["100", "200", "300", "600"] });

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
      <body className={inter.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}
