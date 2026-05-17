"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

/* ─── Leader data ────────────────────────────────────────────────────────── */
const LEADERS = [
    {
        name: "M.P Chandran",
        title: "President, JG University",
        image: "/m-p-chandran.jpg",
        imageAlt: "M.P Chandran — President, JG University",
        bio: `M.P Chandran is a postgraduate in management with more than 30 years of experience in senior and board-level positions in public and private sectors in India and abroad. He is the Chairperson of the Education Task Force, Gujarat Chamber of Commerce and Industry. He is also the chairman of ASIA Charitable Trust (ACT). ACT owns and successfully runs 3 schools, 17 colleges, and JG University.`,
        /* Image on left, text on right */
        imageLeft: true,
    },
    {
        name: "Dr. CA Achyut Dani",
        title: "Director-General and Provost, JG University",
        image: "/achyut-dani.jpg",
        imageAlt: "Dr. CA Achyut Dani — Director-General and Provost, JG University",
        bio: `Dr. CA Achyut Dani has more than 21 years of experience and expertise in academics and industry. He holds a doctorate in management and commerce and is also a research guide. He has been a fellow member of the Committee for Review of Education and Training (CRET) of the Institute of Chartered Accountants of India, a senior mentor and faculty at Academic Staff College, Gujarat University, National Academy of Direct Taxes, DTRTI (Direct Taxes Regional Training Institute), CEI - Confederation of Entrepreneurship Initiatives and with Mission Mentors for strategic management and international collaborations. He is on the Governing Council of the Asian-African Chambers of Commerce & Industry. He is on the Commission Board of CIAC Global and Passion Vista Publications as Senior Board Member, a premium publication house in Asia, Africa, Europe, North America, UK, and UAE. To his credit, he has multiple awards and recognitions for his contribution to the field of education including the Bharat Jyoti Award (National), the Gem of CA Profession Award (ICAI) and the Brilliance in Education Award (CCS). He has authored Textbooks and Self Study Books on Accountancy for the Gujarat Higher Secondary Education Board and numerous reference books on Financial Reporting, Cost Accounting, and Taxation.`,
        /* Text on left, image on right */
        imageLeft: false,
    },
];

/* ─── Single leader card ─────────────────────────────────────────────────── */
function LeaderCard({
    name, title, image, imageAlt, bio, imageLeft, index,
}: {
    name: string; title: string; image: string; imageAlt: string;
    bio: string; imageLeft: boolean; index: number;
}) {
    const imgCol = (
        <motion.div
            initial={{ opacity: 0, x: imageLeft ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="flex justify-center"
        >
            <div className="relative" style={{ width: "320px", maxWidth: "100%" }}>
                {/* Gold glow behind image */}
                <div
                    className="absolute pointer-events-none"
                    style={{
                        inset: "-12px",
                        borderRadius: "28px",
                        background: "radial-gradient(ellipse at center, rgba(212,175,55,0.18) 0%, transparent 70%)",
                        filter: "blur(16px)",
                    }}
                />
                <Image
                    src={image}
                    alt={imageAlt}
                    width={320}
                    height={400}
                    className="leader-img w-full object-cover object-top"
                    style={{ height: "380px" }}
                />
            </div>
        </motion.div>
    );

    const textCol = (
        <motion.div
            initial={{ opacity: 0, x: imageLeft ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col justify-center"
        >
            {/* Quote icon */}
            <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-6"
                style={{ background: "rgba(212,175,55,0.12)" }}
            >
                <Quote className="w-5 h-5" style={{ color: "#d4af37" }} />
            </div>

            {/* Name — serif */}
            <h3
                style={{
                    color: "#0f172a",
                    fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                    fontWeight: 800,
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                    marginBottom: "6px",
                    fontFamily: "Georgia, 'Times New Roman', serif",
                }}
            >
                {name}
            </h3>

            {/* Gold divider + title */}
            <div className="flex items-center gap-3 mb-6">
                <div
                    className="h-[3px] w-10 rounded-full flex-shrink-0"
                    style={{ background: "linear-gradient(90deg, #d4af37, #f0d060)" }}
                />
                <p
                    style={{
                        color: "#d4af37",
                        fontSize: "13px",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                    }}
                >
                    {title}
                </p>
            </div>

            {/* Bio — sans-serif, readable */}
            <p
                style={{
                    color: "#475569",
                    fontSize: "clamp(0.875rem, 1.3vw, 0.95rem)",
                    lineHeight: 1.82,
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                }}
            >
                {bio}
            </p>
        </motion.div>
    );

    return (
        <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
            style={{
                paddingTop: index === 0 ? "0" : "80px",
                paddingBottom: "80px",
                borderBottom: index === 0 ? "1px solid rgba(15,23,42,0.07)" : "none",
            }}
        >
            {imageLeft ? (
                <>
                    {imgCol}
                    {textCol}
                </>
            ) : (
                <>
                    {/* On mobile always image first */}
                    <div className="lg:hidden">{imgCol}</div>
                    {textCol}
                    <div className="hidden lg:block">{imgCol}</div>
                </>
            )}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LEADERSHIP SECTION
═══════════════════════════════════════════════════════════════════════════ */
export default function Leadership() {
    return (
        <section
            id="leadership"
            style={{ background: "#ffffff", paddingTop: "96px", paddingBottom: "96px" }}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="text-center mb-20"
                >
                    {/* Label */}
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-px w-10 rounded-full" style={{ background: "#d4af37" }} />
                        <span style={{
                            color: "#d4af37", fontSize: "12px", fontWeight: 700,
                            letterSpacing: "0.16em", textTransform: "uppercase",
                        }}>
                            Our Leaders
                        </span>
                        <div className="h-px w-10 rounded-full" style={{ background: "#d4af37" }} />
                    </div>

                    <h2 style={{
                        color: "#0f172a",
                        fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                        fontWeight: 800, lineHeight: 1.15,
                        letterSpacing: "-0.02em", marginBottom: "14px",
                        fontFamily: "Georgia, 'Times New Roman', serif",
                    }}>
                        Visionary{" "}
                        <span style={{
                            background: "linear-gradient(135deg, #d4af37 20%, #f0d060 80%)",
                            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                        }}>
                            Leadership
                        </span>
                    </h2>

                    <p style={{
                        color: "#64748b", fontSize: "clamp(0.9rem,1.4vw,1rem)",
                        maxWidth: "540px", margin: "0 auto", lineHeight: 1.75,
                    }}>
                        Guided by decades of experience and a shared vision for academic excellence,
                        our leaders shape the future of education at JG University.
                    </p>
                </motion.div>

                {/* Leader cards */}
                {LEADERS.map((leader, i) => (
                    <LeaderCard key={leader.name} {...leader} index={i} />
                ))}
            </div>
        </section>
    );
}
