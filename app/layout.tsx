import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");if(["ocean","midnight","emerald","sunset"].indexOf(t)>-1){document.documentElement.dataset.theme=t}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
