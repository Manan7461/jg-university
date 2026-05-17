"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Briefcase, FlaskConical, Cpu, BookOpen,
    Monitor, Scale, Atom, Microscope,
    Palette, Zap, Plane, GraduationCap,
    ChevronDown, ArrowRight, Download,
} from "lucide-react";

/* ─── Palette ────────────────────────────────────────────────────────────── */
const GOLD = "#d4af37";
const GOLD_L = "#f0d060";
const NAVY = "#0f172a";

/* ═══════════════════════════════════════════════════════════════════════════
   SCHOOL DATA — all 11 schools with full program lists
═══════════════════════════════════════════════════════════════════════════ */
interface Program {
    code: string;
    name: string;
    duration: string;
    degree: string;
}
interface School {
    id: string;
    icon: React.ElementType;
    name: string;
    short: string;
    color: string;
    bg: string;
    programs: Program[];
}

const SCHOOLS: School[] = [
    {
        id: "management",
        icon: Briefcase,
        name: "School of Management",
        short: "Management",
        color: "#3B82F6",
        bg: "rgba(59,130,246,0.08)",
        programs: [
            { code: "BBA (Hons)", name: "Bachelor of Business Administration", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "iMBA", name: "Integrated BBA + MBA", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "iMBA – Global Business", name: "Integrated BBA + MBA – Global Business", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "iMBA – Intl. Trade & Finance", name: "Integrated BBA + MBA – International Trade & Finance", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "BBA (Hons) – Intl. Trade & Finance", name: "Bachelor of Business Administration – Intl. Trade & Finance", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "MBA", name: "Master of Business Administration", duration: "2 years, 4 semesters", degree: "Postgraduate" },
            { code: "Masters – Intl. Trade & Finance", name: "Master of Business Administration – Intl. Trade & Finance", duration: "2 years, 4 semesters", degree: "Postgraduate" },
            { code: "PGD – Banking & Finance", name: "Post Graduate Diploma – Banking & Finance", duration: "1 year, 2 semesters", degree: "Diploma" },
        ],
    },
    {
        id: "sias",
        icon: Microscope,
        name: "School of Investigative & Applied Sciences",
        short: "SIAS",
        color: "#8B5CF6",
        bg: "rgba(139,92,246,0.08)",
        programs: [
            { code: "iM.Sc. – Forensic Science", name: "Integrated B.Sc. + M.Sc. Forensic Science", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "iM.Sc. – Cyber Security & Digital Forensics", name: "Integrated B.Sc. + M.Sc. Cyber Security & Digital Forensics", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "iM.Sc. – Reproductive Biology & Clinical Embryology", name: "Integrated B.Sc. + M.Sc. Reproductive Biology & Clinical Embryology", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "M.Sc. – Cyber Security & Digital Forensics", name: "Master of Science – Cyber Security & Digital Forensics", duration: "2 years, 4 semesters", degree: "Postgraduate" },
            { code: "M.Sc. – Forensic Science & Technology", name: "Master of Science – Forensic Science & Technology", duration: "2 years, 4 semesters", degree: "Postgraduate" },
            { code: "M.Sc. – Clinical Embryology & ART", name: "Master of Science – Clinical Embryology & ART", duration: "2 years, 4 semesters", degree: "Postgraduate" },
        ],
    },
    {
        id: "engineering",
        icon: Cpu,
        name: "School of Engineering",
        short: "Engineering",
        color: "#EF4444",
        bg: "rgba(239,68,68,0.08)",
        programs: [
            { code: "B.Tech – CSE", name: "Bachelor of Technology – Computer Science & Engineering", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Tech – IT", name: "Bachelor of Technology – Information Technology", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Tech – AI & DS", name: "Bachelor of Technology – Data Science", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Tech – AI & ML", name: "Bachelor of Technology – Artificial Intelligence", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Tech – CE", name: "Bachelor of Technology – Computer Engineering", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Tech – CSE (AI)", name: "Bachelor of Technology – CSE – Artificial Intelligence", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Tech – CSE (AI & ML)", name: "Bachelor of Technology – CSE – Artificial Intelligence & Machine Learning", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Tech – CSE (BDA)", name: "Bachelor of Technology – CSE – Big Data Analytics", duration: "4 years, 8 semesters", degree: "Undergraduate" },
        ],
    },
    {
        id: "commerce",
        icon: BookOpen,
        name: "School of Commerce",
        short: "Commerce",
        color: "#10B981",
        bg: "rgba(16,185,129,0.08)",
        programs: [
            { code: "B.Com (Hons)", name: "Bachelor of Commerce", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Com (Hons) with ACCA", name: "Bachelor of Commerce (Hons) with ACCA", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "M.Com (Hons)", name: "M.Com (Hons) – International Accounting & Taxation", duration: "2 years, 4 semesters", degree: "Postgraduate" },
        ],
    },
    {
        id: "computing",
        icon: Monitor,
        name: "School of Computing",
        short: "Computing",
        color: "#F59E0B",
        bg: "rgba(245,158,11,0.08)",
        programs: [
            { code: "BCA (Hons)", name: "Bachelor of Computer Applications", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "iMSc (IT)", name: "Integrated BSc + MSc (IT)", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "iMCA", name: "Integrated BCA + MCA", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "MCA", name: "Master of Computer Applications", duration: "2 years, 4 semesters", degree: "Postgraduate" },
            { code: "MCA – AI & Full Stack Dev", name: "Master of Computer Applications – AI & Full Stack Development", duration: "2 years, 4 semesters", degree: "Postgraduate" },
        ],
    },
    {
        id: "law",
        icon: Scale,
        name: "School of Law",
        short: "Law",
        color: "#6366F1",
        bg: "rgba(99,102,241,0.08)",
        programs: [
            { code: "LL.M.", name: "Master of Legislative Law", duration: "2 years, 4 semesters", degree: "Postgraduate" },
            { code: "LL.B.", name: "Bachelor of Legislative Law", duration: "3 years, 6 semesters", degree: "Undergraduate" },
        ],
    },
    {
        id: "science-tech",
        icon: Atom,
        name: "School of Science & Technology",
        short: "Science & Tech",
        color: "#06B6D4",
        bg: "rgba(6,182,212,0.08)",
        programs: [
            { code: "iMSc (IT-Sp)", name: "Integrated BSc + MSc (IT-Specialization)", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "MSc (IT-Sp)", name: "Master of Science (IT-Specialization)", duration: "2 years, 4 semesters", degree: "Postgraduate" },
        ],
    },
    {
        id: "research",
        icon: FlaskConical,
        name: "School of Research & Innovation",
        short: "Ph.D.",
        color: "#EC4899",
        bg: "rgba(236,72,153,0.08)",
        programs: [
            { code: "Ph.D. – Commerce", name: "Doctor of Philosophy – Commerce", duration: "3–5 years", degree: "Doctoral" },
            { code: "Ph.D. – Management", name: "Doctor of Philosophy – Management", duration: "3–5 years", degree: "Doctoral" },
            { code: "Ph.D. – Computing", name: "Doctor of Philosophy – Computing", duration: "3–5 years", degree: "Doctoral" },
            { code: "Ph.D. – Interdisciplinary", name: "Doctor of Philosophy – Interdisciplinary", duration: "3–5 years", degree: "Doctoral" },
            { code: "Ph.D. – Law", name: "Doctor of Philosophy – Law", duration: "3–5 years", degree: "Doctoral" },
        ],
    },
    {
        id: "design",
        icon: Palette,
        name: "School of Design",
        short: "Design",
        color: "#F97316",
        bg: "rgba(249,115,22,0.08)",
        programs: [
            { code: "B.Design – UI/UX", name: "Bachelor of Design – UI/UX", duration: "3 years, 6 semesters", degree: "Undergraduate" },
            { code: "B.Design (Hons) – UI/UX", name: "Bachelor of Design (Hons) – UI/UX", duration: "4 years, 8 semesters", degree: "Undergraduate" },
            { code: "B.Design – Game Design", name: "Bachelor of Design – Game Design", duration: "3 years, 6 semesters", degree: "Undergraduate" },
            { code: "B.Design (Hons) – Game Design", name: "Bachelor of Design (Hons) – Game Design", duration: "4 years, 8 semesters", degree: "Undergraduate" },
        ],
    },
    {
        id: "emerging-tech",
        icon: Zap,
        name: "School of Emerging Technology",
        short: "Emerging Tech",
        color: "#84CC16",
        bg: "rgba(132,204,22,0.08)",
        programs: [
            { code: "Metaverse", name: "Metaverse", duration: "Short-term", degree: "Certificate" },
            { code: "Data Science & AI/ML", name: "Data Science, AI-ML", duration: "Short-term", degree: "Certificate" },
            { code: "Mobile Applications", name: "Mobile Applications (Flutter & React Native)", duration: "Short-term", degree: "Certificate" },
            { code: "Blockchain", name: "Blockchain", duration: "Short-term", degree: "Certificate" },
            { code: "Digital Marketing", name: "Digital Marketing", duration: "Short-term", degree: "Certificate" },
            { code: "Cyber Security", name: "Cyber Security", duration: "Short-term", degree: "Certificate" },
            { code: "Robotic Process Automation", name: "Robotic Process Automation", duration: "Short-term", degree: "Certificate" },
            { code: "Industrial IoT", name: "Industrial IoT", duration: "Short-term", degree: "Certificate" },
            { code: "Full Stack Architect", name: "Full Stack Architect", duration: "Short-term", degree: "Certificate" },
            { code: "Azure DevOps", name: "Azure DevOps", duration: "Short-term", degree: "Certificate" },
        ],
    },
    {
        id: "aviation",
        icon: Plane,
        name: "School of Aviation & Hospitality",
        short: "Aviation",
        color: "#0EA5E9",
        bg: "rgba(14,165,233,0.08)",
        programs: [
            { code: "iMBA – Aviation, Hospitality & Travel", name: "Integrated BBA + MBA – Aviation, Hospitality & Travel Management", duration: "5 years, 10 semesters", degree: "Integrated" },
            { code: "Masters – Aviation, Hospitality & Travel", name: "Masters in Aviation, Hospitality & Travel Management", duration: "2 years, 4 semesters", degree: "Postgraduate" },
        ],
    },
];

/* ─── Degree badge colours ───────────────────────────────────────────────── */
const DEGREE_COLORS: Record<string, { bg: string; text: string }> = {
    Undergraduate: { bg: "rgba(59,130,246,0.10)", text: "#3B82F6" },
    Postgraduate: { bg: "rgba(212,175,55,0.12)", text: "#d4af37" },
    Integrated: { bg: "rgba(16,185,129,0.10)", text: "#10B981" },
    Doctoral: { bg: "rgba(236,72,153,0.10)", text: "#EC4899" },
    Diploma: { bg: "rgba(249,115,22,0.10)", text: "#F97316" },
    Certificate: { bg: "rgba(132,204,22,0.10)", text: "#84CC16" },
};

/* ─── School tab button ──────────────────────────────────────────────────── */
function SchoolTab({ school, active, onClick }: { school: School; active: boolean; onClick: () => void }) {
    const Icon = school.icon as React.FC<{ className?: string; style?: React.CSSProperties }>;
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold
                 whitespace-nowrap transition-all duration-300 focus:outline-none flex-shrink-0"
            style={{
                background: active ? school.color : "transparent",
                color: active ? "#ffffff" : "#64748b",
                boxShadow: active ? `0 4px 16px ${school.color}40` : "none",
                border: active ? "none" : "1px solid rgba(15,23,42,0.08)",
            }}
        >
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span className="hidden sm:inline">{school.short}</span>
        </button>
    );
}

/* ─── Program row ────────────────────────────────────────────────────────── */
function ProgramRow({ program, color, index }: { program: Program; color: string; index: number }) {
    const badge = DEGREE_COLORS[program.degree] ?? { bg: "rgba(100,116,139,0.10)", text: "#64748b" };
    return (
        <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.04, ease: "easeOut" }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3
                 px-4 py-3.5 rounded-xl group transition-all duration-300"
            style={{ background: "rgba(15,23,42,0.02)", border: "1px solid rgba(15,23,42,0.06)" }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = `${color}08`;
                (e.currentTarget as HTMLElement).style.borderColor = `${color}30`;
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(15,23,42,0.02)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(15,23,42,0.06)";
            }}
        >
            {/* Left: code + name */}
            <div className="flex items-start gap-3 min-w-0">
                <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                    style={{ background: color }}
                />
                <div className="min-w-0">
                    <p className="font-bold text-sm leading-tight" style={{ color: NAVY }}>
                        {program.code}
                    </p>
                    <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "#64748b" }}>
                        {program.name}
                    </p>
                </div>
            </div>

            {/* Right: duration + degree badge */}
            <div className="flex items-center gap-2 flex-shrink-0 pl-4 sm:pl-0">
                <span className="text-xs font-medium" style={{ color: "#94a3b8" }}>
                    {program.duration}
                </span>
                <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap"
                    style={{ background: badge.bg, color: badge.text }}
                >
                    {program.degree}
                </span>
            </div>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PROGRAMS SECTION
═══════════════════════════════════════════════════════════════════════════ */
export default function Programs() {
    const [activeId, setActiveId] = useState<string>(SCHOOLS[0].id);
    const [showAll, setShowAll] = useState(false);

    const active = SCHOOLS.find(s => s.id === activeId)!;
    const PREVIEW = 5;
    const displayed = showAll ? active.programs : active.programs.slice(0, PREVIEW);
    const hasMore = active.programs.length > PREVIEW;

    // Reset showAll when tab changes
    const handleTab = (id: string) => {
        setActiveId(id);
        setShowAll(false);
    };

    const vp = { once: true, margin: "-80px" as const };

    return (
        <section id="programs" className="py-20 lg:py-28" style={{ background: "#f8fafc" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ── Section header ─────────────────────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={vp}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-12"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-px w-10 rounded-full" style={{ background: GOLD }} />
                        <span style={{ color: GOLD, fontSize: "12px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }}>
                            Our Programs
                        </span>
                        <div className="h-px w-10 rounded-full" style={{ background: GOLD }} />
                    </div>
                    <h2 style={{
                        color: NAVY, fontSize: "clamp(1.9rem,3.5vw,2.8rem)",
                        fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: "12px",
                    }}>
                        Future-Ready Degrees for a{" "}
                        <span style={{
                            background: `linear-gradient(135deg,${GOLD} 20%,${GOLD_L} 80%)`,
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                        }}>
                            Changing World
                        </span>
                    </h2>
                    <p style={{ color: "#64748b", fontSize: "clamp(0.9rem,1.4vw,1rem)", maxWidth: "560px", margin: "0 auto", lineHeight: 1.7 }}>
                        11 schools · 80+ programs spanning Business, Technology, Law, Science, Design & more.
                        All designed to make you industry-ready from day one.
                    </p>
                </motion.div>

                {/* ── School tabs — horizontal scroll ────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={vp}
                    transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                    className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-hide"
                    style={{ scrollbarWidth: "none" }}
                >
                    {SCHOOLS.map(school => (
                        <SchoolTab
                            key={school.id}
                            school={school}
                            active={activeId === school.id}
                            onClick={() => handleTab(school.id)}
                        />
                    ))}
                </motion.div>

                {/* ── Active school panel ─────────────────────────────────────────── */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeId}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="rounded-2xl overflow-hidden"
                        style={{
                            background: "white",
                            border: "1px solid rgba(15,23,42,0.08)",
                            boxShadow: "0 4px 24px rgba(15,23,42,0.07)",
                        }}
                    >
                        {/* Panel header */}
                        <div
                            className="flex items-center gap-4 px-6 py-5"
                            style={{
                                background: `linear-gradient(135deg, ${active.color}12, ${active.color}06)`,
                                borderBottom: `1px solid ${active.color}20`,
                            }}
                        >
                            <div
                                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ background: active.bg }}
                            >
                                {(() => { const ActiveIcon = active.icon as React.FC<{ className?: string; style?: React.CSSProperties }>; return <ActiveIcon className="w-5 h-5" style={{ color: active.color }} />; })()}
                            </div>
                            <div>
                                <h3 style={{ color: NAVY, fontWeight: 800, fontSize: "16px", lineHeight: 1.3 }}>
                                    {active.name}
                                </h3>
                                <p style={{ color: "#64748b", fontSize: "12px", marginTop: "2px" }}>
                                    {active.programs.length} program{active.programs.length !== 1 ? "s" : ""} available
                                </p>
                            </div>
                            {/* Download brochure shortcut */}
                            <a
                                href="/Brochure_2025_NEW.pdf"
                                download
                                className="ml-auto flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg
                           transition-all duration-300 hover:opacity-80 flex-shrink-0"
                                style={{
                                    background: `${active.color}15`,
                                    color: active.color,
                                    border: `1px solid ${active.color}30`,
                                }}
                            >
                                <Download className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">Brochure</span>
                            </a>
                        </div>

                        {/* Program list */}
                        <div className="p-5 space-y-2">
                            {displayed.map((prog, i) => (
                                <ProgramRow key={prog.code} program={prog} color={active.color} index={i} />
                            ))}
                        </div>

                        {/* Show more / less */}
                        {hasMore && (
                            <div className="px-5 pb-5">
                                <button
                                    onClick={() => setShowAll(v => !v)}
                                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl
                             text-sm font-semibold transition-all duration-300"
                                    style={{
                                        background: `${active.color}08`,
                                        color: active.color,
                                        border: `1px solid ${active.color}20`,
                                    }}
                                >
                                    {showAll
                                        ? "Show Less"
                                        : `Show ${active.programs.length - PREVIEW} More Programs`}
                                    <ChevronDown
                                        className="w-4 h-4 transition-transform duration-300"
                                        style={{ transform: showAll ? "rotate(180deg)" : "rotate(0deg)" }}
                                    />
                                </button>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* ── Stats row ──────────────────────────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={vp}
                    transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8"
                >
                    {[
                        { value: "11", label: "Schools" },
                        { value: "80+", label: "Programs" },
                        { value: "UG + PG", label: "All Levels" },
                        { value: "Ph.D", label: "Research" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="text-center py-4 rounded-xl"
                            style={{ background: "white", border: "1px solid rgba(15,23,42,0.07)" }}
                        >
                            <p style={{
                                background: `linear-gradient(135deg,${GOLD},${GOLD_L})`,
                                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                                fontWeight: 800, fontSize: "1.5rem",
                            }}>{stat.value}</p>
                            <p style={{ color: "#64748b", fontSize: "12px", marginTop: "2px", fontWeight: 500 }}>{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* ── Bottom CTA ─────────────────────────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={vp}
                    transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
                >
                    <button
                        onClick={() => document.querySelector("#admissions")?.scrollIntoView({ behavior: "smooth" })}
                        className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm
                       transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                        style={{ background: NAVY, color: "white" }}
                    >
                        <GraduationCap className="w-4 h-4" />
                        Apply for Admission
                        <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                        href="/Brochure_2025_NEW.pdf"
                        download
                        className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm
                       transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                        style={{
                            background: `linear-gradient(135deg,${GOLD},#a8891e)`,
                            color: NAVY,
                            boxShadow: `0 4px 18px rgba(212,175,55,0.35)`,
                        }}
                    >
                        <Download className="w-4 h-4" />
                        Download Full Brochure
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
