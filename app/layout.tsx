import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Ujjawal Mishra | Entry-Level Data Analyst",
  description:
    "Entry-level Data Analyst and AI/ML undergrad skilled in Python, SQL, Excel, Power BI and Tableau. Based in Lucknow, India.",
  openGraph: {
    title: "Ujjawal Mishra | Entry-Level Data Analyst",
    description: "Python, SQL, Excel, Power BI, Tableau and machine learning projects.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} font-sans`}>{children}</body>
    </html>
  );
}
