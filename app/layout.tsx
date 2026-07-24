import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Shell } from "@/components/layout/Shell";
import "./globals.css";

// TODO: verify exact family name against Figma Dev Mode — click any text layer
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Chai Reader — Discover, Read & Chat with Books",
    template: "%s | Chai Reader",
  },
  description:
    "An AI-powered book-commerce platform designed to transform how people discover and experience books through reading, chatting with books, and more. Owned and operated by Ailaysa Technologies Pvt Ltd.",
  keywords: ["books", "reading", "AI", "book discovery", "chat with books", "Chai Reader"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full font-body antialiased">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
