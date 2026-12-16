import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Mona_Sans, Fragment_Mono } from "next/font/google";
import "./globals.css";

const display = Schibsted_Grotesk({
  variable: "--f-display",
  subsets: ["latin"],
});

const sans = Mona_Sans({
  variable: "--f-sans",
  subsets: ["latin"],
});

const mono = Fragment_Mono({
  variable: "--f-mono",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "PT Sistem Aplikasi Digital — Software house end-to-end",
  description:
    "Kami merancang, membangun, dan menjalankan software untuk bisnis di Indonesia dan Australia: ERP, LMS, POS, platform booking, chatbot AI, HRIS, SaaS multi-tenant, payment gateway, dan infrastruktur Kubernetes.",
  openGraph: {
    title: "PT Sistem Aplikasi Digital",
    description: "20+ proyek besar. Indonesia & Australia. End-to-end, dari ide sampai Kubernetes.",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0f0c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
