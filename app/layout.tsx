import type { Metadata, Viewport } from "next";
import { Work_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const workSans = Work_Sans({ variable: "--font-work-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  // Fictional company: keep it out of search results.
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${workSans.variable} antialiased`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
