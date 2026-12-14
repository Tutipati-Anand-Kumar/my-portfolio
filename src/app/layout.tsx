import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "Tutipati Anand Kumar — Full-Stack Developer",
  description:
    "Editorial motion portfolio of Tutipati Anand Kumar, Full Stack Developer (MERN Stack & Python) building web, mobile, and desktop applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#F6F5F0] text-[#0B0D12] font-sans antialiased selection:bg-[#DF1F26]/15 selection:text-[#991B1B]">
        <Providers>
          <Preloader />
          <Navbar />
          <div className="relative min-h-screen flex flex-col print:min-h-0 print:block">
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
