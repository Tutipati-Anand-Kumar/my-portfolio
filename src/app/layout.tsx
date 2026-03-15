import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import "./globals.css";
import { Providers } from "./providers";
import ScrollToTop from "@/components/ScrollToTop";
import Preloader from "@/components/Preloader";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Tutipati Anand Kumar - Portfolio",
  description: "Modern Developer Portfolio of Tutipati Anand Kumar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} font-poppins`}>
        <Providers>
          <Preloader />
          {children}
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
