import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CustomerGraph | Merchant Dashboard",
  description:
    "CustomerGraph is the customer identity infrastructure for offline commerce. Turn every receipt into a customer relationship.",
  keywords: [
    "customer retention",
    "loyalty program",
    "QR codes",
    "offline commerce",
    "customer identity",
  ],
  openGraph: {
    title: "CustomerGraph | Merchant Dashboard",
    description: "The Identity Infrastructure for Offline Commerce",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
