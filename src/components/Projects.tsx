"use client";

import { motion, Variants, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Code2, Rocket, Laptop, ChevronLeft, ChevronRight, Sparkles, FolderIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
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

const projects = [
  {
    title: "MSCureChain",
    subtitle: "Multi-Tenant Hospital Management System",
    desc: [
      "Built a multi-tenant platform with tenant-based data isolation.",
      "Implemented RBAC with JWT for Super Admin, Doctors, and Patients.",
      "Core healthcare workflows: scheduling, prescriptions, billing, and lab management."
    ],
    tech: ["Next.js", "Node.js", "Express", "MongoDB", "Zustand", "Docker", "AWS"],
    github: "https://github.com/MS-TECH-HIVE/Multitenant_MsCurechain_Frontend.git",
    live: "https://www.mscurechain.com",
    images: ["/assets/mscurechain_1.png", "/assets/mscurechain_2.png", "/assets/mscurechain_3.png"] // Dummies
  },
  {
    title: "Currency Converter",
    subtitle: "Real-time Exchange Rate App",
    desc: [
      "Dynamic currency conversion using external exchange rate APIs.",
      "Responsive UI with glassmorphism and real-time updates.",
      "Track history and multiple currency pairings simultaneously."
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "REST API", "Vercel"],
    github: "https://github.com/Tutipati-Anand-Kumar/currency-converter.git",
    live: "https://currency-converter-one-khaki.vercel.app/",
    images: ["/assets/currency.png"] // Dummies
  },
  {
    title: "Recipe Application",
    subtitle: "Smart Cooking Assistant",
    desc: [
      "Search and discover thousands of recipes by ingredient or type.",
      "Save favorites and generate shopping lists automatically.",
      "Mobile-first responsive design for kitchen-ready use."
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CMS", "Edamam API"],
    github: "https://github.com/Tutipati-Anand-Kumar/recipe-frontend.git",
    live: "https://recipe-frontend-ebon-phi.vercel.app/",
    images: ["/assets/recipe_1.png", "/assets/recipe_2.png", "/assets/recipe_3.png"] // Dummies
  },
  {
    title: "E-Commerce Platform",
    subtitle: "Full-Stack Shopping Experience",
    desc: [
      "Functional cart system, product filtering, and search logic.",
      "Secure checkout flow and user order history management.",
      "Admin dashboard for product and inventory control."
    ],
    tech: ["React", "Node.js", "Express", "Stripe API", "MongoDB"],
    github: "https://github.com/Tutipati-Anand-Kumar/ecommerce-frontend.git",
    live: "https://ecommerce-frontend-ipd6w99py-anand-kumars-projects-7801c0b4.vercel.app/",
    images: ["/assets/ecommerce_1.png", "/assets/ecommerce_2.png", "/assets/ecommerce_3.png"] // Dummies
  },
  {
    title: "Tripzo",
    subtitle: "AI-Powered Travel Planner",
    desc: [
      "Integrated Gemini AI for intelligent travel itineraries.",
      "Real-time weather data and interactive map routing.",
      "Multi-user trip management and authentication."
    ],
    tech: ["HTML", "JavaScript", "Gemini AI", "Node.js", "MongoDB"],
    github: "https://github.com/Tutipati-Anand-Kumar/Tripzo-Fullstack-Project.git",
    live: "https://tripzo-fullstack-project.vercel.app/",
    images: ["/assets/tripzo_1.png", "/assets/tripzo_2.png", "/assets/tripzo_3.png"] // Dummies
  },
  {
    title: "Todo List",
    subtitle: "MERN Stack Task Management",
    desc: [
      "Secure registration and login with JWT authentication.",
      "Full CRUD operations with persistent MongoDB storage.",
      "Categorization and task priority management."
    ],
    tech: ["React", "Express", "Node.js", "MongoDB", "Tailwind"],
    github: "https://github.com/Tutipati-Anand-Kumar/todo-list-frontend.git",
    live: "https://todo-list-frontend-rose.vercel.app/",
    images: ["/assets/todo_list_1.png", "/assets/todo_list_2.png", "/assets/todo_list_3.png"] // Dummies
  }
];

// Cube Slider Component
const CubeSlider = ({ images }: { images: string[] }) => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative w-full aspect-video overflow-hidden rounded-2xl border border-white/5 shadow-inner">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="relative h-full w-full"
        >
          <Image
            src={images[index]}
            alt="Project Preview"
            fill
            className="object-contain"
            priority
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Controls */}
      <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
        <button onClick={prev} className="p-1 rounded-full bg-black/40 text-white backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors">
          <ChevronLeft size={18} />
        </button>
        <button onClick={next} className="p-1 rounded-full bg-black/40 text-white backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-blue-400' : 'w-1 bg-white/30'}`} 
          />
        ))}
      </div>
    </div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="py-12 md:py-24 relative overflow-hidden bg-[#0a0f1e] text-white">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 blur-[150px] rounded-full" />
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
            <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
              <FolderIcon className="text-blue-400 w-8 h-8" />
            </div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-300 to-blue-500">
              My Featured Projects
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-40 shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
            <p className="text-slate-400 mt-6 max-w-2xl text-lg leading-relaxed">
              A showcase of my journey in full-stack engineering, from intelligent management systems to creative web interactive apps.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="bg-white/[0.02] rounded-[2.5rem] border border-white/5 backdrop-blur-md overflow-hidden flex flex-col group h-full transition-all duration-500 hover:bg-white/[0.04] hover:shadow-[0_0_40px_rgba(59,130,246,0.1)]"
            >
              <div className="p-6 pb-2">
                <CubeSlider images={project.images} />
              </div>

              <div className="p-8 pt-4 flex flex-col flex-grow">
                <div className="h-12 flex items-center mb-2">
                   <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                </div>
                <p className="text-blue-400/80 text-xs font-black uppercase tracking-widest mb-4">
                  {project.subtitle}
                </p>
                
                <ul className="space-y-2 mb-6 flex-grow">
                  {project.desc.map((point, i) => (
                    <li key={i} className="text-slate-400 text-xs leading-relaxed flex gap-2">
                      <span className="text-blue-500 mt-1.5 h-1 w-1 rounded-full bg-blue-500 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-blue-500/5 rounded-lg border border-blue-500/10 text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 border-t border-white/5">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.github}
                    target="_blank"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-bold"
                  >
                    <Github size={18} />
                    <span>Source</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.live}
                    target="_blank"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20 text-sm font-bold"
                  >
                    <Rocket size={18} />
                    <span>Demo</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
