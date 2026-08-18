import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fisherfirstfreelancing.com"),
  title: {
    default: "FisherFirstFreelancing | Detroit Website Design & Business Tools",
    template: "%s | FisherFirstFreelancing",
  },
  description:
    "FisherFirstFreelancing helps Metro Detroit small businesses launch high-converting websites, business tools, and local SEO systems that drive leads and bookings.",
  keywords: [
    "Metro Detroit web design",
    "Detroit small business websites",
    "local SEO for small business",
    "business tools for service companies",
    "web design for local businesses",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "FisherFirstFreelancing",
    description:
      "Website design, business tools, and landing-page templates built for Metro Detroit small businesses.",
    url: "https://fisherfirstfreelancing.com",
    siteName: "FisherFirstFreelancing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FisherFirstFreelancing",
    description:
      "Detroit-focused web design, local SEO, and business tools for growing small businesses.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.16),_transparent_24%),linear-gradient(180deg,#f8fafc_0%,#f8fafc_100%)] text-slate-900">
        {children}
      </body>
    </html>
  );
}
