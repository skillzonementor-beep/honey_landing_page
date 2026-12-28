import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Aurelia Apiaries — Single-Origin Golden Honey",
  description:
    "ISO 22000 certified, NMR-verified single-origin golden honey crafted for specialty retail, executive gifting, and enterprise culinary supply.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${newsreader.variable} antialiased`}
    >
      <body className="min-h-screen bg-canvas text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
