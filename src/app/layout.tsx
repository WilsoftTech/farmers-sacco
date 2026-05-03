import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rukungiri Farmers SACCO | Empowering Farmers Through Financial Growth",
  description:
    "Rukungiri Farmers SACCO is a trusted farmer-focused cooperative financial institution serving rural and urban communities through savings, loans, agriculture financing, and financial literacy in Western Uganda.",
  keywords: [
    "SACCO in Rukungiri",
    "Farmers SACCO Uganda",
    "Agricultural loans Uganda",
    "Savings and Credit Cooperative Uganda",
    "Rukungiri SACCO",
    "cooperative banking Uganda",
    "farmers cooperative",
    "microfinance Uganda",
    "agriculture financing",
    "school fees loans",
  ],
  authors: [{ name: "Rukungiri Farmers SACCO" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Rukungiri Farmers SACCO | Empowering Farmers Through Financial Growth",
    description:
      "A trusted farmer-focused cooperative financial institution serving communities through savings, loans, and agriculture financing in Western Uganda.",
    type: "website",
    locale: "en_UG",
    siteName: "Rukungiri Farmers SACCO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rukungiri Farmers SACCO",
    description:
      "Empowering Farmers Through Financial Growth in Western Uganda",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased bg-background text-foreground font-[family-name:var(--font-poppins)]`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
