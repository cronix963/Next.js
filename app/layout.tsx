import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({ 
  subsets: ["latin"], 
  weight: ["500", "700", "800"], 
  variable: "--font-hanken-grotesk" 
});

export const metadata: Metadata = {
  title: "Frontend Mentor - Results Summary Component",
  description: "A challenge from Frontend Mentor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hankenGrotesk.variable} font-grotesk antialiased min-h-screen flex items-center justify-center bg-gray-100`}>
        {children}
      </body>
    </html>
  );
}