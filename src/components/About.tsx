"use client";

import { motion, Variants } from "framer-motion";
import { Heart, Sparkles, BadgeCheck, Rocket } from "lucide-react";
import Image from "next/image";

// Defined outside to avoid re-creation and potential issues
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

export default function About() {
  const hobbies = [
    { title: "Chess", icon: "♟️", desc: "Strategy" },
    { title: "Music", icon: "🎵", desc: "Rhythms" },
    { title: "Building", icon: "🤖", desc: "Projects" },
    { title: "Kabbadi", icon: "🏃", desc: "Athleticism" },
  ];

  const highlights = [
    { icon: <BadgeCheck className="text-blue-400/80" />, text: "Full Stack Development" },
    { icon: <Rocket className="text-purple-400/80" />, text: "Scalable Web Solutions" },
    { icon: <Sparkles className="text-yellow-400/80" />, text: "Modern UI/UX Design" },
  ];

  return (
    <section id="about" className="py-12 md:py-20 relative overflow-hidden bg-[#0a0f1e] text-white">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-1 md:px-6 relative z-10 max-w-8xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-300 to-blue-500">
            About Me
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full opacity-60" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid lg:grid-cols-[0.8fr_1.2fr] gap-2 items-start"
        >
          {/* Left: Photo Section - Adjusted proportions */}
          <motion.div
            variants={fadeInLeft}
            className="relative w-full max-w-[280px] md:max-w-[370px] mx-auto lg:ml-16 lg:mr-0"
          >
            <div className="relative aspect-[3/5] group overflow-hidden rounded-[2.5rem]">
              {/* Subtle Glow */}
              <div className="absolute -inset-2 bg-gradient-to-br from-blue-600/10 to-purple-600/10 opacity-40 blur-2xl rounded-[3rem]" />

              <div className="relative h-full w-full overflow-hidden border border-white/10 bg-white/5 z-10 rounded-[2.5rem]">
                <Image
                  src="/assets/mine.jpg"
                  alt="Anand Kumar"
                  fill
                  style={{ objectFit: 'fill', objectPosition: 'center' }}
                  className="transition-transform duration-1000 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Tighter thin corners - Curved style */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-blue-400/50 z-20 rounded-tl-[1.5rem]" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-purple-400/50 z-20 rounded-br-[1.5rem]" />
            </div>
          </motion.div>

          {/* Right Column: Text & Hobbies */}
          <div className="flex flex-col gap-8">
            <motion.div variants={fadeInUp} className="space-y-6 bg-white/[0.02] p-8 rounded-[2rem] border border-white/5 backdrop-blur-sm shadow-xl">
              <h3 className="text-lg md:text-2xl font-bold leading-tight text-slate-100">
                Crafting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Future</span> of Web
              </h3>

              <div className="space-y-4 text-slate-400 text-base md:text-lg leading-relaxed">
                <p>
                  I am a fresher and aspiring <span className="text-blue-300 font-semibold">Full Stack Developer</span> with a strong foundation in <span className="text-slate-200">Python, HTML, CSS, JavaScript, React, Next.js, Node.js, Express.js, MongoDB, TypeScript, SQL, and Django</span>.
                </p>
                <p>
                  Specializing in the <span className="text-purple-300">frontend</span>, I build interactive experiences with <span className="bg-white/5 px-2 py-0.5 rounded text-sm text-slate-300">Next.js</span>. I am driven by performance, scalability, and pixel-perfect design.
                </p>
                <p>
                  Seeking opportunities to collaborate on projects and grow as a <span className="text-blue-400 font-bold tracking-wide">Software Development Engineer</span>.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {highlights.map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500/5 rounded-xl border border-white/5 hover:border-blue-500/20 transition-all"
                  >
                    {item.icon}
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Hobbies Section - De-saturated and more subtle */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <h3 className="text-lg md:text-2xl font-bold px-2 flex items-center gap-3 text-slate-200">
                <Heart className="text-red-500/60 fill-red-500/20 w-6 h-6" />
                Passion & Play
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4">
                {hobbies.map((hobby, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.04)" }}
                    className="bg-white/[0.01] p-6 rounded-2xl flex flex-col items-center text-center border border-white/[0.04] transition-all duration-300 group"
                  >
                    <div className="text-3xl mb-3 opacity-60 group-hover:opacity-100 transition-opacity">
                      {hobby.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-300 text-sm tracking-tight">{hobby.title}</h4>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter mt-1">{hobby.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
