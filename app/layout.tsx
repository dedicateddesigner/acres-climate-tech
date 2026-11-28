import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.scss";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ACRES | Carbon Removal for Indian Agriculture",
    template: "%s | ACRES",
  },
  description:
    "ACRES connects carbon removal pathways with Indian agriculture through Distributed Biochar and Enhanced Rock Weathering.",
  icons: {
    icon: "/assets/logo/png/favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
