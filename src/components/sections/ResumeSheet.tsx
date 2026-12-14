"use client";

import { Download, ExternalLink, Printer } from "lucide-react";
import {
  educationList,
  experienceSummary,
  internships,
  personalInfo,
  personalProjects,
  productionProducts,
} from "@/data/portfolioData";

const resumeSkillLines = [
  { label: "Languages", value: "JavaScript (ES6+), TypeScript, Python" },
  {
    label: "Frontend",
    value: "React.js, Next.js, HTML5, CSS3, Tailwind CSS, Zustand, Redux",
  },
  {
    label: "Backend",
    value:
      "Node.js, Express.js, Django, RESTful API Design, JWT Authentication, RBAC, Multi-Tenant Architecture",
  },
  {
    label: "Databases",
    value: "MongoDB, MySQL, SQLite, PostgreSQL, Oracle SQL",
  },
  {
    label: "Tools & Platforms",
    value: "Git, GitHub, Postman, VS Code, CI/CD Pipelines, Agile/Scrum",
  },
  {
    label: "Fundamentals",
    value: "Data Structures & Algorithms, OOP, System Design, SDLC",
  },
  {
    label: "AI Coding Tools",
    value: "Antigravity, Cursor, Claude Code",
  },
];

const resumeExperienceTech: Record<string, string> = {
  mscurechain: "Next.js, TypeScript, Node.js, Express.js, MongoDB",
  "mscurechain-patient": "React Native, Expo",
  "ms-billings": "MERN Stack (MongoDB, Express.js, React.js, Node.js)",
  "ynr-fishes": "MERN Stack (MongoDB, Express.js, React.js, Node.js)",
  "ms-tech-hive": "MERN Stack, Next.js",
};

const resumeProjectOrder = [
  "tripzo",
  "todo-mern",
  "cli-booking-apps",
  "familykart",
  "recipeapp",
  "parallel-prefix-adders",
];

const resumeProjectTitleOverrides: Record<string, string> = {
  "parallel-prefix-adders": "Performance Analysis of Parallel Prefix Adders",
};

const resumeProjectBackendUrls: Record<string, string> = {
  "todo-mern": "https://github.com/Tutipati-Anand-Kumar/todo-list-backend",
  familykart: "https://github.com/Tutipati-Anand-Kumar/ecommerce-backend",
  recipeapp: "https://github.com/Tutipati-Anand-Kumar/recipe-backend",
};

const resumeProjectLiveOverrides: Record<string, string> = {
  familykart: "https://ecommerce-frontend-iota-dusky.vercel.app/",
};

const resumeCliBookingLinks = [
  {
    label: "Food Ordering",
    href: "https://github.com/Tutipati-Anand-Kumar/cli-based-food-ordering-system",
  },
  {
    label: "Movie Booking",
    href: "https://github.com/Tutipati-Anand-Kumar/cli-based-movie-booking-system",
  },
  {
    label: "Event Booking",
    href: "https://github.com/Tutipati-Anand-Kumar/CLI-event-ticket-booking-system",
  },
];

const resumeProjectTechOverrides: Record<string, string> = {
  tripzo: "HTML, CSS, JS, Node.js, Express.js, MongoDB",
  "todo-mern": "React, Tailwind CSS, Node.js, Express.js, MongoDB",
  "cli-booking-apps": "Python, SQLite",
  familykart: "React, Tailwind CSS, Node.js, Express.js, MongoDB",
  recipeapp: "React, Tailwind CSS, Node.js, Express.js, MongoDB",
  "parallel-prefix-adders": "Verilog HDL, Xilinx Vivado",
};

const resumeProjectSummaries: Record<string, string> = {
  tripzo:
    "Developed full-stack travel app with auth, trip management, and booking; incorporated Gemini AI, OpenWeatherMap & MapQuest APIs for intelligent recommendations.",
  "todo-mern":
    "Constructed a MERN app with secure user authentication, CRUD task management, and a responsive Tailwind CSS interface.",
  "cli-booking-apps":
    "Three standalone CLI applications (Food Ordering, Movie Booking, Event Booking) with admin/user login, CRUD operations, seat management, and SQLite persistence.",
  familykart:
    "Full-stack e-commerce platform with product browsing, cart management, JWT auth, admin dashboard, RBAC, and dark/light theme support.",
  recipeapp:
    "Responsive full-stack recipe browsing and meal planning app with real-time backend API integration and seamless UI across all screen sizes.",
  "parallel-prefix-adders":
    "Developed and benchmarked Kogge-Stone vs Brent-Kung adders; analysed delay, area, and power for high-speed data path optimization.",
};

export default function ResumeSheet() {
  const orderedProjects = resumeProjectOrder
    .map((id) => personalProjects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="resume"
      className="relative py-16 sm:py-24 print:py-0 print:m-0"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6 print:max-w-none print:px-0 print:space-y-0">
        {/* Action Header (hidden on print) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 no-print">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#C81E2B]">
              Official Resume
            </p>
            <h2 className="font-poster text-3xl sm:text-4xl uppercase text-[#0B0D12] mt-1">
              Curriculum Vitae
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="/AnandKumar_Resume.pdf"
              download="AnandKumar_Resume.pdf"
              title="Download AnandKumar_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B0D12] border border-black/15 shadow-sm hover:border-[#C81E2B]/50 hover:text-[#C81E2B] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <Download size={13} className="text-[#DF1F26]" />
              Download
            </a>
            <a
              href="/AnandKumar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              title="Open AnandKumar_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B0D12] border border-black/15 shadow-sm hover:border-[#C81E2B]/50 hover:text-[#C81E2B] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <ExternalLink size={13} className="text-[#0B0D12]" />
              Open
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              title="Print 1-page resume"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#DF1F26] px-3.5 py-1.5 text-xs font-semibold text-white shadow-crimson hover:bg-[#c5171e] active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <Printer size={13} />
              Print
            </button>
          </div>
        </div>

        {/* Exact 1-Page Printable Resume Matching AnandKumar_Resume.pdf */}
        <div
          id="printable-resume-sheet"
          className="rounded-3xl bg-white border border-black/10 shadow-studio-lg p-6 sm:p-10 space-y-4 print:rounded-none print:border-0 print:shadow-none print:p-0 print:space-y-1.5 text-[#111827] font-sans"
        >
          {/* Header */}
          <div className="text-center pb-1.5 print:pb-0.5 space-y-0.5 print:space-y-0">
            <h3 className="text-xl sm:text-2xl print:text-[16px] print:leading-tight font-extrabold tracking-wide text-[#0F172A] uppercase">
              {personalInfo.name.toUpperCase()}
            </h3>
            <p className="text-xs sm:text-sm print:text-[10.5px] print:leading-tight font-bold text-[#1D4ED8]">
              Full Stack Developer | MERN Stack | Python
            </p>
            <p className="text-[11px] sm:text-xs print:text-[9px] print:leading-tight text-[#334155] flex flex-wrap justify-center gap-x-1.5 gap-y-0.5">
              <a
                href="tel:+918328470402"
                className="text-[#334155] hover:text-[#1D4ED8] hover:underline"
              >
                {personalInfo.phone}
              </a>
              <span>|</span>
              <a
                href={personalInfo.emailHref}
                className="text-[#1D4ED8] hover:underline"
              >
                {personalInfo.email}
              </a>
              <span>|</span>
              <a
                href={personalInfo.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline"
              >
                LinkedIn
              </a>
              <span>|</span>
              <a
                href={personalInfo.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline"
              >
                GitHub
              </a>
              <span>|</span>
              <a
                href="https://anand-kumar-portfolio-two.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] hover:underline"
              >
                Portfolio
              </a>
            </p>
          </div>

          {/* CAREER OBJECTIVE */}
          <div className="space-y-1 print:space-y-0.5">
            <h4 className="text-[11px] sm:text-xs print:text-[9.5px] print:leading-tight font-extrabold uppercase tracking-wider text-[#1E40AF] border-b border-[#1E40AF]/70 pb-0.5">
              CAREER OBJECTIVE
            </h4>
            <p className="text-[11px] sm:text-xs print:text-[8.8px] print:leading-[1.28] text-[#1F2937] leading-snug">
              {personalInfo.careerObjective}
            </p>
          </div>

          {/* TECHNICAL SKILLS */}
          <div className="space-y-1 print:space-y-0.5">
            <h4 className="text-[11px] sm:text-xs print:text-[9.5px] print:leading-tight font-extrabold uppercase tracking-wider text-[#1E40AF] border-b border-[#1E40AF]/70 pb-0.5">
              TECHNICAL SKILLS
            </h4>
            <div className="space-y-0.5 print:space-y-0 text-[11px] sm:text-xs print:text-[8.8px] print:leading-[1.28] leading-snug">
              {resumeSkillLines.map((row) => (
                <p key={row.label}>
                  <span className="font-bold text-[#0F172A]">{row.label}: </span>
                  <span className="text-[#1F2937]">{row.value}</span>
                </p>
              ))}
            </div>
          </div>

          {/* PROFESSIONAL EXPERIENCE */}
          <div className="space-y-1.5 print:space-y-0.5">
            <h4 className="text-[11px] sm:text-xs print:text-[9.5px] print:leading-tight font-extrabold uppercase tracking-wider text-[#1E40AF] border-b border-[#1E40AF]/70 pb-0.5">
              PROFESSIONAL EXPERIENCE
            </h4>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs print:text-[9px] print:leading-tight">
              <p className="font-bold text-[#0F172A]">
                {experienceSummary.role} ·{" "}
                <a
                  href="http://www.mstechhive.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:underline"
                >
                  {experienceSummary.company}
                </a>
              </p>
              <span className="italic text-[#475569]">
                {experienceSummary.period}
              </span>
            </div>

            <div className="space-y-1.5 print:space-y-0.5">
              {productionProducts.map((product) => (
                <div key={product.id} className="space-y-0.5 print:space-y-0">
                  <div className="flex flex-wrap items-baseline gap-1.5 text-[11px] sm:text-xs print:text-[8.8px] print:leading-[1.24]">
                    <span className="font-bold text-[#0F172A]">
                      {Number(product.number)}. {product.name} — {product.headline}
                    </span>
                    <span className="italic text-[#475569]">
                      | {resumeExperienceTech[product.id]}
                    </span>
                    {product.liveUrl && (
                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#1D4ED8] hover:underline"
                      >
                        Live
                      </a>
                    )}
                  </div>
                  <p className="text-[11px] sm:text-xs print:text-[8.5px] print:leading-[1.25] text-[#1F2937] leading-snug">
                    {product.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PROJECTS */}
          <div className="space-y-1.5 print:space-y-0.5">
            <h4 className="text-[11px] sm:text-xs print:text-[9.5px] print:leading-tight font-extrabold uppercase tracking-wider text-[#1E40AF] border-b border-[#1E40AF]/70 pb-0.5">
              PROJECTS
            </h4>
            <div className="space-y-1.5 print:space-y-0.5">
              {orderedProjects.map((proj) => {
                const liveHref = resumeProjectLiveOverrides[proj.id] ?? proj.live;
                const displayTitle = resumeProjectTitleOverrides[proj.id] ?? proj.title;

                return (
                  <div key={proj.id} className="space-y-0.5 print:space-y-0">
                    <div className="flex flex-wrap items-baseline gap-1.5 text-[11px] sm:text-xs print:text-[8.8px] print:leading-[1.24]">
                      <span className="font-bold text-[#0F172A]">
                        {displayTitle}
                        {proj.id === "parallel-prefix-adders" ||
                        proj.id === "todo-mern" ||
                        proj.id === "cli-booking-apps"
                          ? ""
                          : ` — ${proj.subtitle}`}
                      </span>
                      <span className="italic text-[#475569]">
                        | {resumeProjectTechOverrides[proj.id] ?? proj.tech.join(", ")}
                      </span>
                      {proj.id === "tripzo" && proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#1D4ED8] hover:underline"
                        >
                          GitHub
                        </a>
                      )}
                      {(proj.id === "todo-mern" ||
                        proj.id === "familykart" ||
                        proj.id === "recipeapp") &&
                        proj.github && (
                          <>
                            <a
                              href={proj.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#1D4ED8] hover:underline"
                            >
                              Frontend
                            </a>
                            <a
                              href={
                                resumeProjectBackendUrls[proj.id] ??
                                personalInfo.socials[1].href
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#1D4ED8] hover:underline"
                            >
                              Backend
                            </a>
                          </>
                        )}
                      {proj.id === "cli-booking-apps" && (
                        <span className="inline-flex flex-wrap items-center gap-1 font-semibold text-[#1D4ED8]">
                          {resumeCliBookingLinks.map((cliLink, idx) => (
                            <span key={cliLink.label}>
                              <a
                                href={cliLink.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                              >
                                {cliLink.label}
                              </a>
                              {idx < resumeCliBookingLinks.length - 1 ? " ·" : ""}
                            </span>
                          ))}
                        </span>
                      )}
                      {liveHref && (
                        <a
                          href={liveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#1D4ED8] hover:underline"
                        >
                          Live
                        </a>
                      )}
                    </div>
                    <p className="text-[11px] sm:text-xs print:text-[8.5px] print:leading-[1.25] text-[#1F2937] leading-snug">
                      {resumeProjectSummaries[proj.id] ?? proj.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* INTERNSHIPS / TRAINING */}
          <div className="space-y-1 print:space-y-0.5">
            <h4 className="text-[11px] sm:text-xs print:text-[9.5px] print:leading-tight font-extrabold uppercase tracking-wider text-[#1E40AF] border-b border-[#1E40AF]/70 pb-0.5">
              INTERNSHIPS / TRAINING
            </h4>
            {internships.map((intern) => (
              <div key={intern.title} className="space-y-0.5 print:space-y-0">
                <div className="flex flex-wrap justify-between gap-2 text-[11px] sm:text-xs print:text-[8.8px] print:leading-[1.24]">
                  <span className="font-bold text-[#0F172A]">
                    {intern.title} ·{" "}
                    <span className="text-[#1D4ED8]">{intern.organization}</span>
                  </span>
                  <span className="italic text-[#475569]">{intern.period}</span>
                </div>
                <p className="text-[10.5px] sm:text-[11px] print:text-[8.3px] print:leading-[1.2] italic text-[#475569]">
                  Stack: {intern.stack.join(", ")}
                </p>
                <p className="text-[11px] sm:text-xs print:text-[8.5px] print:leading-[1.24] text-[#1F2937] leading-snug">
                  • {intern.description}
                </p>
              </div>
            ))}
          </div>

          {/* EDUCATION */}
          <div className="space-y-1 print:space-y-0.5">
            <h4 className="text-[11px] sm:text-xs print:text-[9.5px] print:leading-tight font-extrabold uppercase tracking-wider text-[#1E40AF] border-b border-[#1E40AF]/70 pb-0.5">
              EDUCATION
            </h4>
            {educationList.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-wrap justify-between gap-2 text-[11px] sm:text-xs print:text-[8.8px] print:leading-[1.25]"
              >
                <p className="text-[#0F172A]">
                  <strong>
                    {edu.institution.startsWith("RK College of Engineering")
                      ? "RK College of Engineering, Kethanakonda"
                      : edu.institution}
                  </strong>{" "}
                  | {edu.degree}
                </p>
                <p className="italic text-[#475569]">
                  {edu.period} | {edu.score}
                </p>
              </div>
            ))}
          </div>

          {/* ACHIEVEMENTS */}
          <div className="space-y-1 print:space-y-0.5">
            <h4 className="text-[11px] sm:text-xs print:text-[9.5px] print:leading-tight font-extrabold uppercase tracking-wider text-[#1E40AF] border-b border-[#1E40AF]/70 pb-0.5">
              ACHIEVEMENTS
            </h4>
            <ul className="list-disc pl-4 space-y-0.5 print:space-y-0 text-[11px] sm:text-xs print:text-[8.5px] print:leading-[1.25] text-[#1F2937] leading-snug">
              <li>
                Secured 2nd prize at Project Expo, Azura 2K24 Fest — RK College of
                Engineering.
              </li>
              <li>
                Awarded 1st prize at Treasure Hunt, Azura 2K24 Fest — RK College
                of Engineering.
              </li>
              <li>
                Achieved a perfect 10.0 GPA in 10th class; recognized with the
                Pratibha Award.
              </li>
              <li>
                Selected as an NMMS (National Means-cum-Merit Scholarship)
                recipient in 8th class.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
