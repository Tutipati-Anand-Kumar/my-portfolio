"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const year = new Date().getFullYear();

  const socialIcons = [
    { icon: <Linkedin size={16} />, href: personalInfo.socials[0].href, label: "LinkedIn" },
    { icon: <Github size={16} />, href: personalInfo.socials[1].href, label: "GitHub" },
    { icon: <Twitter size={16} />, href: personalInfo.socials[2].href, label: "X (Twitter)" },
    { icon: <Instagram size={16} />, href: personalInfo.socials[3].href, label: "Instagram" },
    { icon: <WhatsAppIcon size={16} />, href: personalInfo.socials[4].href, label: "WhatsApp" },
  ];

  const pageLinks = [
    { label: "Home", href: "/" },
    { label: "Production Work", href: "/work" },
    { label: "Projects", href: "/projects" },
    { label: "About & Resume", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#0B0D12] text-white no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="font-poster text-2xl tracking-wide text-white leading-none">
                ANAND<span className="text-[#DF1F26]">•</span>
              </span>
              <span className="text-xs font-medium text-white/60">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-white/60 max-w-md">
              Full Stack Developer building reliable, human-centered web, mobile, and desktop software.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-white/70">
              <a
                href={personalInfo.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-[#DF1F26] transition-colors"
              >
                <Mail size={13} /> {personalInfo.email}
              </a>
              <a
                href={personalInfo.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#DF1F26] transition-colors"
              >
                <Phone size={13} /> {personalInfo.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {pageLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-white/70 hover:text-[#DF1F26] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-nowrap items-center gap-2">
            {socialIcons.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-2.5 rounded-full bg-white/10 border border-white/10 text-white/80 hover:bg-[#DF1F26] hover:text-white hover:border-[#DF1F26] hover:-translate-y-0.5 transition-all"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/45">
          <p>&copy; {year} {personalInfo.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">Engineered with Next.js · TypeScript · GSAP</p>
        </div>
      </div>
    </footer>
  );
}
