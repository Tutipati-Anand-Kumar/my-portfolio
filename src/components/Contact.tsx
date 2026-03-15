"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  // Form states for validation and tracking
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Update data
    setFormData(prev => ({ ...prev, [name]: value }));

    // Real-time Validation
    let errorMsg = "";
    if (name === "name" && value.length > 70) errorMsg = "Max 70 characters allowed";
    if (name === "subject" && value.length > 70) errorMsg = "Max 70 characters allowed";
    if (name === "message" && value.length > 400) errorMsg = "Max 400 characters allowed";
    if (name === "email" && value && !/^\S+@\S+\.\S+$/.test(value)) errorMsg = "Invalid email format";

    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    // Check for errors before submitting
    if (Object.values(errors).some(msg => msg !== "")) return;

    setLoading(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        formRef.current.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { icon: <Mail className="text-blue-400" />, label: "Email", value: "anandk85260@gmail.com", href: "mailto:anandk85260@gmail.com" },
    { icon: <Phone className="text-purple-400" />, label: "Phone", value: "+91 8328470402", href: "tel:+918328470402" },
    { icon: <MapPin className="text-cyan-400" />, label: "Location", value: "Kakinada, India", href: "#" },
  ];

  return (
    <section id="contact" className="py-12 md:py-24 relative overflow-hidden bg-[#0a0f1e] text-white">
      {/* Cosmic BG blurs */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-1 md:px-6 relative z-10 max-w-8xl">
        <motion.div
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: "-100px" }}
           variants={fadeInUp}
           className="text-center mb-16"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
              <MessageSquare className="text-blue-400 w-8 h-8" />
            </div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">
              Get In Touch
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full opacity-40" />
            <p className="text-slate-400 mt-4 max-w-xl text-sm md:text-base">
              Have a question or want to work together? Drop a message and let's build something amazing!
            </p>
          </div>
        </motion.div>
        
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 mx-auto">
          {/* Left Column: Info only */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-8"
          >
            <div className="grid gap-4">
              {contactInfo.map((info, idx) => (
                <motion.a
                  key={idx}
                  variants={fadeInUp}
                  href={info.href}
                  whileHover={{ x: 10, backgroundColor: "rgba(255,255,255,0.04)" }}
                  className="bg-white/[0.02] p-6 rounded-[2rem] border border-white/5 backdrop-blur-md transition-all flex items-center gap-6 group"
                >
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-blue-500/30 transition-colors">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{info.label}</h4>
                    <p className="text-sm font-bold text-slate-100">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div variants={fadeInUp} className="p-8 bg-gradient-to-br from-blue-600/5 to-purple-600/5 rounded-[2.5rem] border border-white/5">
               <h4 className="text-sm font-bold text-white/80 mb-2">Response Time</h4>
               <p className="text-xs text-slate-500 leading-relaxed italic">
                 "I typically respond within 24 hours. Your message is important to me, and I look forward to connecting!"
               </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="bg-white/[0.02] p-8 md:p-12 rounded-[3.rem] border border-white/5 backdrop-blur-xl relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[80px] group-hover:bg-blue-500/10 transition-colors" />
            
            <form ref={formRef} onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center ml-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</label>
                    <span className="text-[9px] text-slate-600">{formData.name.length}/70</span>
                  </div>
                  <input
                    name="name"
                    required
                    maxLength={70}
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full p-4 rounded-2xl bg-white/[0.03] border ${errors.name ? 'border-red-500/50' : 'border-white/10'} outline-none focus:border-blue-500/50 transition-all text-white text-sm`}
                    placeholder="Anand Kumar"
                  />
                  {errors.name && <p className="text-[10px] text-red-400 ml-2">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Email Address</label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full p-4 rounded-2xl bg-white/[0.03] border ${errors.email ? 'border-red-500/50' : 'border-white/10'} outline-none focus:border-blue-500/50 transition-all text-white text-sm`}
                    placeholder="anand@example.com"
                  />
                  {errors.email && <p className="text-[10px] text-red-400 ml-2">{errors.email}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Message Subject</label>
                  <span className="text-[9px] text-slate-600">{formData.subject.length}/70</span>
                </div>
                <input
                  name="subject"
                  required
                  maxLength={70}
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full p-4 rounded-2xl bg-white/[0.03] border ${errors.subject ? 'border-red-500/50' : 'border-white/10'} outline-none focus:border-blue-500/50 transition-all text-white text-sm`}
                  placeholder="Collaborative Project..."
                />
                {errors.subject && <p className="text-[10px] text-red-400 ml-2">{errors.subject}</p>}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Your Message</label>
                  <span className={`text-[9px] ${formData.message.length > 350 ? 'text-red-400' : 'text-slate-600'}`}>{formData.message.length}/400</span>
                </div>
                <textarea
                  name="message"
                  required
                  rows={4}
                  maxLength={400}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full p-4 rounded-2xl bg-white/[0.03] border ${errors.message ? 'border-red-500/50' : 'border-white/10'} outline-none focus:border-blue-500/50 transition-all text-white text-sm resize-none`}
                  placeholder="How can I help you?"
                />
                {errors.message && <p className="text-[10px] text-red-400 ml-2">{errors.message}</p>}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading || Object.values(errors).some(m => m !== "")}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(59,130,246,0.3)] hover:shadow-blue-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                {loading ? "Sending Pulse..." : "Launch Message"}
                <Send size={18} className="translate-x-0 group-hover:translate-x-2 transition-transform" />
              </motion.button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-cyan-400 text-xs font-bold text-center mt-4 border border-cyan-400/20 py-2 rounded-lg bg-cyan-400/5"
                  >
                    🚀 Transmission Successful! I'll get back to you soon.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 text-xs font-bold text-center mt-4 border border-red-400/20 py-2 rounded-lg bg-red-400/5"
                  >
                    ⚠️ Connection error. Please retry.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
