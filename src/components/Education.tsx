"use client";

import { motion, Variants } from "framer-motion";
import { GraduationCap, School, University, Award, Sparkles } from "lucide-react";

export default function Education() {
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
      transition: { staggerChildren: 0.2 }
    }
  };

  const education = [
    {
      date: "2021 - 2025",
      title: "B.Tech in Electronics and Communication Engineering",
      institution: "RK College of Engineering, Kethanakonda",
      grade: "CGPA: 8.0",
      tags: ["Embedded Systems", "Web Development", "Python"],
      icon: <GraduationCap size={24} />,
    },
    {
      date: "2019 - 2021",
      title: "Intermediate (MPC)",
      institution: "Government Junior College, Samalkot",
      grade: "Percentage: 88%",
      tags: ["Mathematics", "Physics", "Chemistry"],
      icon: <University size={24} />,
    },
    {
      date: "2018 - 2019",
      title: "Secondary School Certificate (SSC)",
      institution: "Zilla Parishad High School, G. Vemavaram",
      grade: "GPA: 10.0",
      tags: ["Pratibha Award", "School Topper"],
      icon: <School size={24} />,
    },
  ];

  const achievements = [
    "2nd prize in Project Expo at Azura 2K24 fest in RK College.",
    "1st prize in Treasure Hunt at Azura 2K24 fest in RK College.",
    "Scored 10.0 GPA in 10th class and received Pratibha Award.",
    "Selected for NMMS (National Means-cum-Merit Scholarship) in 8th class.",
  ];

  return (
    <section id="education" className="py-12 md:py-24 relative overflow-hidden bg-[#0a0f1e] text-white">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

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
              <GraduationCap className="text-blue-400 w-8 h-8" />
            </div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-300 to-blue-500">
              Education & Achievements
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-40 shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
          </div>
        </motion.div>
        
        <div className="mx-auto grid lg:grid-cols-[1.5fr_1fr] gap-12">
          {/* Timeline Section */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="relative space-y-8 before:absolute before:inset-0 before:left-8 before:h-full before:w-px before:bg-gradient-to-b before:from-blue-500/50 before:via-purple-500/50 before:to-transparent"
          >
            {education.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="relative pl-20 group"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[25px] top-6 w-3 h-3 rounded-full bg-[#0a0f1e] border-2 border-blue-400 group-hover:scale-150 transition-transform z-10 shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
                
                <div className="bg-white/[0.02] p-8 rounded-[2rem] border border-white/5 backdrop-blur-md group-hover:bg-white/[0.04] transition-all duration-500 shadow-xl group-hover:shadow-blue-500/5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                     <span className="text-blue-400 font-black text-xs uppercase tracking-widest bg-blue-400/10 px-3 py-1 rounded-lg border border-blue-400/20">
                      {item.date}
                    </span>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:border-blue-500/30 transition-colors">
                      {item.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 font-medium mb-2">{item.institution}</p>
                  <p className="text-cyan-400 font-black text-sm mb-4 tracking-tighter">{item.grade}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Achievements Side Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-6"
          >
            <h3 className="text-lg md:text-2xl font-bold flex items-center gap-3 px-2 mb-8 text-slate-100">
              <Award className="text-yellow-500 w-7 h-7" /> Academic Achievements
            </h3>
            
            <div className="grid gap-4">
              {achievements.map((achievement, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  whileHover={{ x: 10, backgroundColor: "rgba(255,255,255,0.04)" }}
                  className="bg-white/[0.01] p-6 rounded-2xl flex gap-4 items-start border border-white/5 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-yellow-500/5 text-yellow-500 border border-yellow-500/20 group-hover:scale-110 transition-transform">
                    <Award size={18} />
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-200 transition-colors">{achievement}</p>
                </motion.div>
              ))}
            </div>

            {/* Extra Decorative Element */}
            <div className="mt-12 p-8 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
               <Sparkles className="absolute -right-4 -top-4 text-white/5 w-24 h-24 rotate-12 group-hover:rotate-45 transition-transform duration-1000" />
               <h4 className="text-lg font-bold mb-2 text-white/80">Continuous Learning</h4>
               <p className="text-xs text-slate-500 leading-relaxed italic">
                 "I am dedicated to expanding my technical horizon through rigorous study and practical implementation of cutting-edge technologies."
               </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
