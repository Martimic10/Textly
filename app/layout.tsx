import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Textly — Turn Any Text Into Something Useful",
  description:
    "No prompting. No thinking. Just paste and transform into summaries, emails, tasks, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-[#EFEFEF] text-black antialiased">
        {children}
      </body>
    </html>
  );
}
