import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import NavBar from "@/components/navigation/NavBar";

const poppins = Geist({
  variable: "--font-poppins",
  subsets: ["latin"],
});

const h1Font = Geist_Mono({
  variable: "--font-h1",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Myo Anatomy",
  description: "Muscle Anatomy Learning App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${h1Font.variable} antialiased`}
      >
        <NavBar />
        {children}
      </body>
    </html>
  );
}
