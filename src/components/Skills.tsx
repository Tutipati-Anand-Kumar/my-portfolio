"use client";

import { motion, Variants } from "framer-motion";
import { Wrench, Terminal, Database, Cpu, Layout, Sparkles } from "lucide-react";

export default function Skills() {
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

  const skillCategories = [
    {
      title: "Frameworks & UI",
      icon: <Layout className="text-blue-400 w-6 h-6" />,
      skills: ["React", "Next.js", "Django", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3"],
    },
    {
      title: "Core & Backend",
      icon: <Cpu className="text-purple-400 w-6 h-6" />,
      skills: ["Python", "JavaScript", "TypeScript", "Node.js", "Express.js", "C", "Java"],
    },
    {
      title: "Data & Tools",
      icon: <Database className="text-cyan-400 w-6 h-6" />,
      skills: ["MySQL", "MongoDB", "SQLite", "PostgreSQL", "Git", "GitHub", "Docker", "Vercel"],
    },
  ];

  return (
    <section id="skills" className="py-12 md:py-24 relative overflow-hidden bg-[#0a0f1e] text-white">
      {/* Cosmic Background blurs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-600/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/5 blur-[150px] rounded-full" />
      </div>

      <div className="container mx-auto px-1 md:px-6 relative z-10 max-w-8xl">
        <motion.div
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: "-100px" }}
           variants={fadeInUp}
           className="text-center mb-20"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20"
            >
              <Wrench className="text-blue-400 w-8 h-8" />
            </motion.div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-300 to-blue-500">
              Technical Expertise
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-40 shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
          </div>
        </motion.div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="bg-white/[0.02] p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-sm hover:bg-white/[0.04] transition-all duration-500 group relative"
            >
              {/* Corner accent */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <Sparkles className="text-yellow-400/50 w-4 h-4" />
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-blue-500/30 transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight text-slate-100">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.1)", borderColor: "rgba(59, 130, 246, 0.3)" }}
                    className="px-4 py-2 bg-white/[0.02] rounded-xl text-xs font-medium text-slate-400 border border-white/5 hover:text-blue-300 transition-all cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom decorative line */}
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mt-24 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" 
        />
      </div>
    </section>
  );
}
