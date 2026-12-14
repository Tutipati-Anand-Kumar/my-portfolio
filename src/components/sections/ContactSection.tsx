"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, FileText, Github, Instagram, Linkedin, Send, Twitter, X } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { COUNTRY_PHONE_CODES, type CountryPhoneCode } from "@/data/countryPhoneCodes";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import CountryPhoneInput from "@/components/ui/CountryPhoneInput";

function validatePhoneDigits(digits: string, country: CountryPhoneCode): string {
  if (!digits) return "";
  if (digits.length < country.minDigits || digits.length > country.maxDigits) {
    const range =
      country.minDigits === country.maxDigits
        ? `${country.maxDigits}`
        : `${country.minDigits}–${country.maxDigits}`;
    return `Enter ${range} digits (${country.name})`;
  }
  return "";
}

export default function ContactSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const [selectedCountry, setSelectedCountry] = useState<CountryPhoneCode>(
    COUNTRY_PHONE_CODES[0]
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [emailUser, emailDomain] = personalInfo.email.split("@");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    let msg = "";
    if (name === "name" && value.length > 70) msg = "Max 70 characters allowed";
    if (name === "subject" && value.length > 70) msg = "Max 70 characters allowed";
    if (name === "message" && value.length > 500) msg = "Max 500 characters allowed";
    if (name === "email" && value && !/^\S+@\S+\.\S+$/.test(value))
      msg = "Please enter a valid email address";

    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handlePhoneDigitsChange = (digits: string) => {
    setFormData((prev) => ({ ...prev, phone: digits }));
    setErrors((prev) => ({
      ...prev,
      phone: validatePhoneDigits(digits, selectedCountry),
    }));
  };

  const handleSelectCountry = (country: CountryPhoneCode) => {
    setSelectedCountry(country);
    const trimmed = formData.phone.slice(0, country.maxDigits);
    setFormData((prev) => ({ ...prev, phone: trimmed }));
    setErrors((prev) => ({
      ...prev,
      phone: validatePhoneDigits(trimmed, country),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(errors).some((m) => m !== "")) return;

    setLoading(true);
    setStatus("idle");

    try {
      const payload = {
        ...formData,
        phone: formData.phone ? `+${selectedCountry.dial} ${formData.phone}` : "",
      };
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className={`relative ${
        standalone ? "min-h-[calc(100dvh-4rem)] pt-16" : "min-h-[100dvh] pt-16 sm:pt-20 lg:pt-24"
      } flex flex-col justify-between pb-6 sm:pb-8 bg-[#DF1F26] text-white overflow-x-clip`}
    >
      {/* Top-Left Eyebrow */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-[25]">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
          (06) — CONTACT
        </span>
      </div>

      {/* Center Giant White Typography (z-[5] CENTERED directly behind CarriedSubjectLayer z-[15]) */}
      <div className="relative flex-1 flex items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 w-full min-h-[325px] sm:min-h-[385px]">
        <div
          aria-hidden="true"
          className="relative z-[5] w-full text-center pointer-events-none select-none"
        >
          <h2 className="font-poster text-[5.8rem] sm:text-[9.5rem] lg:text-[13.5rem] xl:text-[16.5rem] uppercase leading-[0.88] text-white tracking-tight">
            <span className="block">LET&apos;S</span>
            <span className="block mt-2 sm:mt-3 lg:mt-4">TALK</span>
          </h2>
        </div>

        {/* Inline Outro Portrait ONLY on standalone /contact */}
        {standalone && (
          <div
            className="relative z-[15] w-full max-w-[300px] sm:max-w-[340px] aspect-[3/4] mx-auto mt-4"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 78%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 78%, transparent 100%)",
            }}
          >
            <Image
              src="/assets/keyframes/outro-cutout.webp"
              alt={personalInfo.name}
              fill
              sizes="90vw"
              className="object-contain object-bottom brightness-[0.98] contrast-[1.06]"
            />
          </div>
        )}
      </div>

      {/* Bottom Minimalist Contact Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-[25]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 pb-4 sm:pb-6 border-b border-white/20">
          {/* Bottom-Left Giant Stacked Email + Copy */}
          <div className="space-y-2 sm:space-y-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group text-left block"
              title="Click to copy email address"
            >
              <span className="block font-poster text-2xl sm:text-4xl lg:text-5xl uppercase leading-[0.9] text-white/75 group-hover:text-white transition-colors">
                {emailUser.toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-2.5 sm:gap-3 font-poster text-2xl sm:text-4xl lg:text-5xl uppercase leading-[0.95] text-white underline decoration-white/40 underline-offset-4">
                @{emailDomain.toUpperCase()}
                <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/15 border border-white/25 text-white no-underline inline-flex items-center gap-1">
                  {copied ? <Check size={11} /> : <Copy size={11} />}
                  {copied ? "Copied" : "Copy"}
                </span>
              </span>
            </button>
          </div>

          {/* Bottom-Right Message CTA */}
          <div className="flex items-center justify-start md:justify-end">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-[#DF1F26] text-xs font-bold shadow-studio hover:bg-[#F6F5F0] transition-colors whitespace-nowrap shrink-0"
            >
              Send a Message <Send size={13} />
            </button>
          </div>
        </div>

        {/* Bottom Single Row: Copyright + All 6 Uniform Pure-Icon Links */}
        <div className="pt-4 pr-14 sm:pr-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}</p>
          <div className="flex flex-row flex-nowrap items-center gap-1.5 sm:gap-2 shrink-0">
            {[
              {
                label: "GitHub",
                href: personalInfo.socials[1].href,
                external: true,
                icon: <Github size={15} />,
              },
              {
                label: "LinkedIn",
                href: personalInfo.socials[0].href,
                external: true,
                icon: <Linkedin size={15} />,
              },
              {
                label: "Resume",
                href: "/about#resume",
                external: false,
                icon: <FileText size={15} />,
              },
              {
                label: "Instagram",
                href: personalInfo.socials[3].href,
                external: true,
                icon: <Instagram size={15} />,
              },
              {
                label: "Twitter",
                href: personalInfo.socials[2].href,
                external: true,
                icon: <Twitter size={15} />,
              },
              {
                label: "WhatsApp",
                href: personalInfo.socials[4].href,
                external: true,
                icon: <WhatsAppIcon size={15} />,
              },
            ].map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex items-center justify-center w-8 h-8 p-2 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white hover:text-[#DF1F26] transition-all shrink-0"
                >
                  {item.icon}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex items-center justify-center w-8 h-8 p-2 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white hover:text-[#DF1F26] transition-all shrink-0"
                >
                  {item.icon}
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* Direct Contact Modal wired to POST /api/contact */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[95] bg-black/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[340px] sm:max-w-xl max-h-[92dvh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white text-[#0B0D12] p-4 sm:p-8 shadow-studio-lg border border-black/10 space-y-3 sm:space-y-5"
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div>
                  <span className="font-mono text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#DF1F26]">
                    Direct Inbox
                  </span>
                  <h3 className="font-poster text-xl sm:text-3xl uppercase text-[#0B0D12] mt-0.5 leading-none">
                    Send a Message
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close message form"
                  className="p-1.5 sm:p-2 rounded-full bg-[#F6F5F0] text-[#0B0D12] hover:bg-[#DF1F26] hover:text-white transition-colors shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                  <div className="space-y-0.5 sm:space-y-1">
                    <label
                      htmlFor="modal-name"
                      className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#0B0D12]/60"
                    >
                      Your Name
                    </label>
                    <input
                      id="modal-name"
                      name="name"
                      required
                      maxLength={70}
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Recruiter or Hiring Manager"
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl bg-[#F6F5F0] border border-black/10 text-xs sm:text-sm outline-none focus:bg-white focus:border-[#DF1F26]"
                    />
                    {errors.name && <p className="text-[10px] sm:text-xs text-[#DF1F26]">{errors.name}</p>}
                  </div>
                  <div className="space-y-0.5 sm:space-y-1">
                    <label
                      htmlFor="modal-email"
                      className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#0B0D12]/60"
                    >
                      Email Address
                    </label>
                    <input
                      id="modal-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@company.com"
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl bg-[#F6F5F0] border border-black/10 text-xs sm:text-sm outline-none focus:bg-white focus:border-[#DF1F26]"
                    />
                    {errors.email && <p className="text-[10px] sm:text-xs text-[#DF1F26]">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                  <div className="space-y-0.5 sm:space-y-1">
                    <label
                      htmlFor="modal-subject"
                      className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#0B0D12]/60"
                    >
                      Subject
                    </label>
                    <input
                      id="modal-subject"
                      name="subject"
                      required
                      maxLength={70}
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Full Stack Role / Project"
                      className="w-full px-3 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl bg-[#F6F5F0] border border-black/10 text-xs sm:text-sm outline-none focus:bg-white focus:border-[#DF1F26]"
                    />
                    {errors.subject && <p className="text-[10px] sm:text-xs text-[#DF1F26]">{errors.subject}</p>}
                  </div>
                  <div className="space-y-0.5 sm:space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="modal-phone"
                        className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#0B0D12]/60"
                      >
                        Mobile (Optional)
                      </label>
                      <span className="font-mono text-[8.5px] sm:text-[9.5px] text-[#0B0D12]/50 tabular-nums">
                        {formData.phone.length > 0
                          ? `${formData.phone.length}/${selectedCountry.maxDigits}`
                          : selectedCountry.minDigits === selectedCountry.maxDigits
                          ? `${selectedCountry.maxDigits} digits`
                          : `${selectedCountry.minDigits}-${selectedCountry.maxDigits} digits`}
                      </span>
                    </div>
                    <CountryPhoneInput
                      inputId="modal-phone"
                      selectedCountry={selectedCountry}
                      onSelectCountry={handleSelectCountry}
                      value={formData.phone}
                      onChangeDigits={handlePhoneDigitsChange}
                    />
                    {errors.phone && <p className="text-[10px] sm:text-xs text-[#DF1F26]">{errors.phone}</p>}
                  </div>
                </div>

                <div className="space-y-0.5 sm:space-y-1">
                  <label
                    htmlFor="modal-message"
                    className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#0B0D12]/60"
                  >
                    Message ({formData.message.length}/500)
                  </label>
                  <textarea
                    id="modal-message"
                    name="message"
                    rows={3}
                    required
                    maxLength={500}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about your team or project..."
                    className="w-full h-20 sm:h-28 px-3 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl bg-[#F6F5F0] border border-black/10 text-xs sm:text-sm outline-none focus:bg-white focus:border-[#DF1F26] resize-none"
                  />
                  {errors.message && <p className="text-[10px] sm:text-xs text-[#DF1F26]">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading || Object.values(errors).some((m) => m !== "")}
                  className="studio-btn-primary w-full !py-2.5 sm:!py-3.5 text-xs sm:text-sm disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Message"} <Send size={14} />
                </button>

                {status === "success" && (
                  <p className="text-[11px] sm:text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl py-2 sm:py-2.5 px-3 sm:px-4 text-center">
                    Message sent successfully! Thank you for reaching out.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-[11px] sm:text-xs font-bold text-[#991B1B] bg-[#DF1F26]/10 border border-[#DF1F26]/25 rounded-xl py-2 sm:py-2.5 px-3 sm:px-4 text-center">
                    Could not send right now—please email {personalInfo.email}.
                  </p>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
