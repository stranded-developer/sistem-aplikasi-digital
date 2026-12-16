import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Mona_Sans, Fragment_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/content/site";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PT Sistem Aplikasi Digital — Software House ERP, POS & SaaS Indonesia",
    template: "%s · PT Sistem Aplikasi Digital",
  },
  description:
    "PT Sistem Aplikasi Digital adalah software house end-to-end di Jakarta. Kami membangun ERP, LMS, aplikasi POS, platform booking, chatbot AI, HRIS, SaaS multi-tenant, dan integrasi payment gateway (Midtrans, Xendit, Stripe) untuk bisnis di Indonesia dan Australia.",
  applicationName: "PT Sistem Aplikasi Digital",
  keywords: [
    "PT Sistem Aplikasi Digital",
    "Sistem Aplikasi Digital",
    "software house Jakarta",
    "software house Indonesia",
    "jasa pembuatan aplikasi",
    "jasa pembuatan ERP",
    "aplikasi POS",
    "SaaS multi-tenant",
    "integrasi payment gateway",
    "Midtrans",
    "Xendit",
    "chatbot AI WhatsApp",
  ],
  authors: [{ name: "PT Sistem Aplikasi Digital", url: SITE_URL }],
  creator: "PT Sistem Aplikasi Digital",
  publisher: "PT Sistem Aplikasi Digital",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "PT Sistem Aplikasi Digital",
    description: "20+ proyek besar. Indonesia & Australia. End-to-end, dari ide sampai hasil.",
    url: "/",
    siteName: "PT Sistem Aplikasi Digital",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Sistem Aplikasi Digital",
    description: "20+ proyek besar. Indonesia & Australia. End-to-end, dari ide sampai hasil.",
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
