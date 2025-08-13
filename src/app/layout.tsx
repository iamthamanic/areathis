import type { Metadata } from "next";
import "./globals.css";
import { SWRegister } from "@/components/SWRegister";

export const metadata: Metadata = {
  title: "Areathis",
  description: "Areathis - 2D Sidescroller RPG",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased font-sans`}>
        {children}
        <SWRegister />
      </body>
    </html>
  );
}
