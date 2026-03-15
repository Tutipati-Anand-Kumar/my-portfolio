"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Canvas } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Database, Cloud, Code, Zap, Globe, Cpu, Server, Layers, Layout, GitBranch, Github, Boxes } from "lucide-react";

const PlanetOrbitItem = ({
  children,
  radius,
  duration,
  initialAngle = 0,
  size,
  selfRotateDuration = 20
}: {
  children: React.ReactNode;
  radius: number;
  duration: number;
  initialAngle?: number;
  size: number;
  selfRotateDuration?: number;
}) => {
  return (
    <motion.div
      className="absolute flex items-center justify-center pointer-events-none"
      animate={{
        rotate: [initialAngle, initialAngle + 360]
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "linear"
      }}
      style={{
        width: radius * 2,
        height: radius * 2,
        left: '50%',
        top: '50%',
        marginLeft: -radius,
        marginTop: -radius,
        zIndex: 0
      }}
    >
      <div
        className="absolute"
        style={{
          top: 0,
          left: '50%',
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
        }}
      >
        <motion.div
          animate={{ rotate: [-initialAngle, -(initialAngle + 360)] }}
          transition={{ duration: duration, repeat: Infinity, ease: "linear" }}
          className="w-full h-full"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: selfRotateDuration, repeat: Infinity, ease: "linear" }}
            className="w-full h-full flex items-center justify-center translate-z-0"
          >
            {children}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const FloatingTechBadge = ({
  children,
  angle,
  radius,
  delay = 0
}: {
  children: React.ReactNode;
  angle: number;
  radius: number;
  delay?: number;
}) => {
  // Create an Elliptical orbit to match the rectangular laptop shape
  // Tight gap on all sides: Wide X (sides), Narrow Y (top/bottom)
  const x = Math.cos((angle * Math.PI) / 180) * (radius * 1.25);
  const y = Math.sin((angle * Math.PI) / 180) * (radius * 1.25);

  return (
    <motion.div
      className="absolute z-20 pointer-events-none"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 + delay, duration: 0.5 }}
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y - 20}px)`, // Your preferred vertical balance
        transform: 'translate(-50%, -50%)',
      }}
    >
      <motion.div
        animate={{
          y: [-7, 7, -7]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay
        }}
        className="flex flex-col items-center justify-center gap-0.5 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

function StarBackground() {
  const ref = useRef<any>(null);
  const [sphere] = useState(() => {
    const s = random.inSphere(new Float32Array(15000), { radius: 1.5 }) as Float32Array;
    // Sanitize values to prevent NaN errors
    for (let i = 0; i < s.length; i++) {
      if (isNaN(s[i])) s[i] = 0;
    }
    return s;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 15;
      ref.current.rotation.y -= delta / 20;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}


const TypewriterTitle = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const currentText = texts[index];
      if (isDeleting) {
        setDisplayText(currentText.substring(0, displayText.length - 1));
        setSpeed(50);
      } else {
        setDisplayText(currentText.substring(0, displayText.length + 1));
        setSpeed(150);
      }

      if (!isDeleting && displayText === currentText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % texts.length);
      }
    };

    const timer = setTimeout(handleType, speed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, index, texts, speed]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 border-r-2 border-purple-400 animate-pulse">
      {displayText}
    </span>
  );
};

const BACKGROUNDS = [
  "/assets/nebula-bg.png",
  "/assets/FieryRed&CoolBlueTones.jpg",
  "/assets/SapphireBlue&SilverTones.jpg",
  "/assets/RoyalPurple&GoldenTones.jpg",
  "/assets/NeonPink&CyanTones.jpg",
  "/assets/MysticalGreenTones.jpg",
  "/assets/FieryWarmTones.jpg",
  "/assets/SoftRose&LavenderTones.jpg",
  "/assets/VibrantEmerald&GoldTones.jpg",
  "/assets/FierySunset&MagentaTones.jpg",
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % BACKGROUNDS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative h-auto md:min-h-screen w-full flex items-center overflow-hidden bg-[#020617] pt-12 md:pt-0 text-white">
      {/* Background Layer: Dynamic Nebula Slider */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentBg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "linear" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={BACKGROUNDS[currentBg]}
              alt="Dynamic Cosmic Background"
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Starfield Layer */}
      <div className="absolute inset-0 z-1">
        {mounted && (
          <Canvas camera={{ position: [0, 0, 1] }}>
            <StarBackground />
          </Canvas>
        )}
      </div>

      {/* Shooting Stars */}
      <div className="absolute inset-0 z-2 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="shooting-star"
            style={{
              top: `${Math.random() * 40}%`,
              left: `${Math.random() * 80}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-8 lg:pt-0 pb-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center lg:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black mb-4 tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] uppercase leading-tight"
          >
            Tutipati Anand Kumar
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 min-h-[1.5em]"
          >
            <TypewriterTitle texts={["Full Stack Developer", "Software Engineer", "Problem Solver"]} />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-sm md:text-base lg:text-lg text-gray-400 mb-10 max-w-xl font-light leading-relaxed mx-auto lg:mx-0"
          >
            I am a fresher and aspiring software engineer with knowledge of Python, HTML, CSS, JavaScript, React, SQL, and Django. I thrive at the intersection of problem-solving and modern web technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="flex flex-row gap-4 md:gap-6 justify-center lg:justify-start flex-wrap"
          >
            <a href="#projects" className="cosmic-btn group px-4 py-2 md:px-8 md:py-3 text-sm md:text-base">
              Explore My Projects
              <Zap className="group-hover:animate-bounce" size={18} />
            </a>
            <a href="#contact" className="px-4 py-2 md:px-8 md:py-3 border border-white/20 rounded-lg font-bold text-white hover:bg-white/10 transition-colors backdrop-blur-sm text-sm md:text-base flex items-center justify-center">
              Get In Touch
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content: Laptop & Universe */}
        <div className="lg:-translate-x-[70px] relative flex justify-center items-center h-[450px] md:h-[600px] lg:h-[800px] w-full mt-4 lg:mt-0 overflow-visible">
          <div className="relative w-full h-full flex items-center justify-center max-w-[800px]">

            {/* Planets - Orbiting in a SINGLE circular path */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
              {/* Desktop Orbits - SINGLE RADIUS (420px) */}
              <div className="hidden lg:block relative w-full h-full">
                {[
                { img: "mercury.png", size: 32, rot: 8 },
                { img: "Mars.png", size: 38, rot: 10 },
                { img: "venus.png", size: 52, rot: 12 },
                { img: "earth.png", size: 54, rot: 15 },
                { img: "neptune.png", size: 70, rot: 40 },
                { img: "uranus.png", size: 72, rot: 35 },
                { img: "saturn.png", size: 110, rot: 30 },
                { img: "jupiter.png", size: 140, rot: 25 }
                ].map((p, i) => (
                  <PlanetOrbitItem
                    key={p.img}
                    radius={330}
                    duration={35}
                    initialAngle={i * 45}
                    size={p.size}
                    selfRotateDuration={p.rot}
                  >
                    <Image src={`/assets/${p.img}`} alt={p.img} width={p.size} height={p.size} className="object-contain" />
                  </PlanetOrbitItem>
                ))}
              </div>

              {/* Tablet Orbits - SINGLE RADIUS (310px) */}
              <div className="hidden md:block lg:hidden relative w-full h-full">
                {[
                  { img: "mercury.png", size: 30 },
                  { img: "Mars.png", size: 34 },
                  { img: "venus.png", size: 42 },
                  { img: "earth.png", size: 45 },
                  { img: "neptune.png", size: 52 },
                  { img: "uranus.png", size: 54 },
                  { img: "saturn.png", size: 64 },
                  { img: "jupiter.png", size: 72 }
                ].map((p, i) => (
                  <PlanetOrbitItem
                    key={p.img}
                    radius={300}
                    duration={35}
                    initialAngle={i * 45}
                    size={p.size}
                  >
                    <Image src={`/assets/${p.img}`} alt={p.img} width={p.size} height={p.size} className="object-contain" />
                  </PlanetOrbitItem>
                ))}
              </div>

              {/* Mobile Orbits - SINGLE RADIUS (210px) */}
              <div className="md:hidden relative w-full h-full">
                {[
                   { img: "mercury.png", size: 22 },
                   { img: "Mars.png", size: 24 },
                   { img: "venus.png", size: 28 },
                   { img: "earth.png", size: 32 },
                   { img: "neptune.png", size: 40 },
                   { img: "uranus.png", size: 42 },
                   { img: "saturn.png", size: 52 },
                   { img: "jupiter.png", size: 58 }
                ].map((p, i) => (
                  <PlanetOrbitItem
                    key={p.img}
                    radius={180}
                    duration={30}
                    initialAngle={i * 45}
                    size={p.size}
                  >
                    <Image src={`/assets/${p.img}`} alt={p.img} width={p.size} height={p.size} className="object-contain" />
                  </PlanetOrbitItem>
                ))}
              </div>
            </div>

            {/* Tech Badges - Moved CLOSER to laptop */}
            <div className="absolute inset-0 z-20 pointer-events-none">
              {[
                { src: "html5/html5-original.svg", label: "HTML5", color: "text-orange-500" },
                { src: "css3/css3-original.svg", label: "CSS3", color: "text-blue-500" },
                { src: "javascript/javascript-original.svg", label: "JS", color: "text-yellow-500" },
                { src: "react/react-original.svg", label: "React", color: "text-cyan-400" },
                { src: "nextjs/nextjs-original.svg", label: "Next.js", color: "text-white", bg: true },
                { src: "express/express-original.svg", label: "Express", color: "text-white", bg: true },
                { src: "django/django-plain.svg", label: "Django", color: "text-emerald-600", bg: true },
                { src: "mysql/mysql-original.svg", label: "MySQL", color: "text-sky-500" },
                { src: "github/github-original.svg", label: "Github", color: "text-white", bg: true },
                { src: "nodejs/nodejs-original.svg", label: "Node.js", color: "text-green-500" },
                { src: "typescript/typescript-original.svg", label: "TS", color: "text-blue-400" },
                { src: "mongodb/mongodb-original.svg", label: "MongoDB", color: "text-green-600" },
              ].map((tech, i) => {
                const angle = i * 30; // 360 / 12 = 30
                return (
                  <div key={tech.label}>
                    {/* Desktop Radius (Elliptical Base) */}
                    <div className="hidden lg:block">
                      <FloatingTechBadge angle={angle} radius={210} delay={i * 0.1}>
                        <Image src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.src}`} alt={tech.label} width={22} height={22} className={`object-contain flex-shrink-0 ${tech.bg ? 'bg-white rounded-full p-0.5' : ''}`} />
                        <span className={`text-[7px] font-bold uppercase ${tech.color}`}>{tech.label}</span>
                      </FloatingTechBadge>
                    </div>
                    {/* Tablet Radius */}
                    <div className="hidden md:block lg:hidden">
                      <FloatingTechBadge angle={angle} radius={160} delay={i * 0.1}>
                        <Image src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.src}`} alt={tech.label} width={18} height={18} className={`object-contain flex-shrink-0 ${tech.bg ? 'bg-white rounded-full p-0.5' : ''}`} />
                        <span className={`text-[6px] font-bold uppercase ${tech.color}`}>{tech.label}</span>
                      </FloatingTechBadge>
                    </div>
                    {/* Mobile Radius */}
                    <div className="md:hidden">
                      <FloatingTechBadge angle={angle} radius={110} delay={i * 0.1}>
                        <Image src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.src}`} alt={tech.label} width={14} height={14} className={`object-contain flex-shrink-0 ${tech.bg ? 'bg-white rounded-full p-0.5' : ''}`} />
                        <span className={`text-[5px] font-bold uppercase ${tech.color}`}>{tech.label}</span>
                      </FloatingTechBadge>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Main Laptop Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative z-10 w-full max-w-[340px] md:max-w-[500px] lg:max-w-[650px] transition-all duration-500"
            >
              <div className="relative aspect-video">
                <Image
                  src="/assets/laptop.png"
                  alt="3D Laptop Workspace"
                  fill
                  className="object-contain drop-shadow-[0_0_80px_rgba(59,130,246,0.3)]"
                  priority
                />
              </div>
            </motion.div>

            {/* Glowing Aura behind Laptop */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-600/10 blur-[100px] rounded-full -z-1" />
          </div>
        </div>
      </div>

      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-blue-500/10 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-purple-500/5 rounded-full pointer-events-none" />
    </section>
  );
}
