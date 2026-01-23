import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sfPro = localFont({
  src: [
    {
      path: "../../public/fonts/73a60a23dfa6bf8c-s.p.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/a79f504084ff3ccc-s.p.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/787f8d35816f02a6-s.p.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/c233698d80ce8377-s.p.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sfPro",
});

const openRunde = localFont({
  src: [
    {
      path: "../../public/fonts/648293620770408b-s.p.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/49fce7c6966c54d3-s.p.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-openRunde",
});

const inter = localFont({
  src: [
    {
      path: "../../public/fonts/e4af272ccee01ff0-s.p.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../../public/fonts/c4b700dcb2187787-s.p.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-inter",
});

const rethinkSans = localFont({
  src: [
    {
      path: "../../public/fonts/0b9604ccabf0c9c7-s.woff2",
      weight: "400 800",
      style: "normal",
    },
  ],
  variable: "--font-rethinkSans",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../../public/fonts/9cc5b37ab1350db7-s.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrumentSerif",
});

const urbanist = localFont({
  src: [
    {
      path: "../../public/fonts/a22b1dc24103c00d-s.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-urbanist",
});

const fraunces = localFont({
  src: [
    {
      path: "../../public/fonts/af4bf8399d1aacdf-s.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-fraunces",
});

const geist = localFont({
  src: [
    {
      path: "../../public/fonts/4cf2300e9c8272f7-s.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Mues AI | SaaS Onboarding and Support with AI",
  description:
    "Mues AI transforms SaaS onboarding, product adoption, and support with agentic AI. Guide users and resolve tasks instantly inside your product.",
  keywords: [
    "AI cursor",
    "Cursor Agent",
    "AI-powered assistant",
    "AI-powered product adoption",
    "user onboarding",
    "AI SaaS onboarding",
    "user experience",
    "Agentic AI platforms",
    "AI customer support",
    "Reduce customer churn with Mues AI",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Mues AI | SaaS Onboarding and Support with AI",
    description:
      "Mues AI transforms SaaS onboarding, product adoption, and support with agentic AI. Guide users and resolve tasks instantly inside your product.",
    type: "website",
    locale: "en",
    siteName: "Mues AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mues AI | SaaS Onboarding and Support with AI",
      },
    ],
  },
  twitter: {
    title: "Mues AI | SaaS Onboarding and Support with AI",
    description:
      "Mues AI transforms SaaS onboarding, product adoption, and support with agentic AI. Guide users and resolve tasks instantly inside your product.",
    card: "summary_large_image",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mues AI | SaaS Onboarding and Support with AI",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased ${sfPro.variable} ${openRunde.variable} ${inter.variable} ${rethinkSans.variable} ${instrumentSerif.variable} ${urbanist.variable} ${fraunces.variable} ${geist.variable} font-inter`}
      >
        {children}
      </body>
    </html>
  );
}
