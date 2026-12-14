import type { Metadata } from "next";
import DynamicScrollScene from "@/components/three/DynamicScrollScene";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact — Tutipati Anand Kumar",
  description:
    "Connect with Tutipati Anand Kumar for Full Stack Developer opportunities and collaborations.",
};

export default function ContactPage() {
  return (
    <>
      <DynamicScrollScene mode="contact" />
      <main className="relative z-10 pt-16">
        <ContactSection standalone />
      </main>
    </>
  );
}
