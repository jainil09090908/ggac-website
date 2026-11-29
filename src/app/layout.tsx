import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ggac-edu.com"),
  title: {
    default: `${SITE.name} (G-GAC) — ${SITE.tagline}`,
    template: `%s | ${SITE.shortName} — ${SITE.tagline}`,
  },
  description: SITE.description,
  keywords: [
    "study abroad",
    "education consultancy",
    "scholarships",
    "Juba",
    "Kampala",
    "South Sudan",
    "Uganda",
    "UK universities",
    "Canada study",
    "student visa",
  ],
  openGraph: {
    title: `${SITE.name} (G-GAC) — ${SITE.tagline}`,
    description: SITE.description,
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-charcoal">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
