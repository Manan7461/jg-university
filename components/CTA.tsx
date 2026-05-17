"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, GraduationCap } from "lucide-react";

/* ─── Palette ────────────────────────────────────────────────────────────── */
const NAVY = "#0f172a";
const NAVY2 = "#1e293b";
const GOLD = "#d4af37";
const GOLD_L = "#f0d060";
const GOLD_D = "#a8891e";

/* Trust badge data */
const BADGES = [
    "🏛️ UGC Approved",
    "⭐ NAAC Accredited",
    "🎓 50+ Programs",
    "🤝 500+ Hiring Partners",
];

export default function CTA() {
    return (
        <section
            id="admissions"
            className="relative overflow-hidden"
            style={{
                /* Deep Midnight Navy gradient — professional, no yellow */
                background: `linear-gradient(160deg, ${NAVY} 0%, ${NAVY2} 60%, #0f172a 100%)`,
                paddingTop: "96px",
                paddingBottom: "96px",
            }}
        >
            {/* ── Decorative dot grid ──────────────────────────────────────────── */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(circle, rgba(212,175,55,0.07) 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                }}
            />

            {/* ── Large blurred gold orb — top-right corner ────────────────────── */}
            <div
                aria-hidden="true"
                className="absolute pointer-events-none"
                style={{
                    width: "600px",
                    height: "600px",
                    borderRadius: "50%",
                    background: `radial-gradient(circle, rgba(212,175,55,0.14) 0%, rgba(212,175,55,0.04) 45%, transparent 70%)`,
                    filter: "blur(48px)",
                    top: "-200px",
                    right: "-200px",
                    animation: "orbPulse 6s ease-in-out infinite",
                }}
            />

            {/* ── Smaller gold orb — bottom-left ───────────────────────────────── */}
            <div
                aria-hidden="true"
                className="absolute pointer-events-none"
                style={{
                    width: "400px",
                    height: "400px",
                    borderRadius: "50%",
                    background: `radial-gradient(circle, rgba(212,175,55,0.10) 0%, transparent 65%)`,
                    filter: "blur(40px)",
                    bottom: "-150px",
                    left: "-120px",
                    animation: "orbPulse 8s ease-in-out infinite 2s",
                }}
            />

            {/* ── Thin gold top border ─────────────────────────────────────────── */}
            <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, rgba(212,175,55,0.40), transparent)` }}
            />

            {/* ── Content ──────────────────────────────────────────────────────── */}
            <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                {/* Icon badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="flex justify-center mb-6"
                >
                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{
                            background: `linear-gradient(135deg, rgba(212,175,55,0.18), rgba(212,175,55,0.06))`,
                            border: `1px solid rgba(212,175,55,0.35)`,
                            boxShadow: `0 0 24px rgba(212,175,55,0.18)`,
                        }}
                    >
                        <GraduationCap className="w-7 h-7" style={{ color: GOLD }} />
                    </div>
                </motion.div>

                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: 0.05, ease: "easeOut" }}
                    className="flex justify-center mb-5"
                >
                    <span
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
                        style={{
                            background: "rgba(212,175,55,0.10)",
                            border: `1px solid rgba(212,175,55,0.30)`,
                            color: GOLD,
                        }}
                    >
                        Admissions Open — 2026–27
                    </span>
                </motion.div>

                {/* Heading — white serif */}
                <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.10, ease: "easeOut" }}
                    style={{
                        color: "#ffffff",
                        fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
                        fontWeight: 800,
                        lineHeight: 1.15,
                        letterSpacing: "-0.02em",
                        marginBottom: "20px",
                        fontFamily: "Georgia, 'Times New Roman', serif",
                    }}
                >
                    Ready to Begin Your{" "}
                    <span style={{
                        background: `linear-gradient(135deg, ${GOLD} 20%, ${GOLD_L} 80%)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                    }}>
                        Journey?
                    </span>
                </motion.h2>

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.18, ease: "easeOut" }}
                    style={{
                        color: "#94a3b8",
                        fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
                        lineHeight: 1.78,
                        marginBottom: "40px",
                        maxWidth: "520px",
                        margin: "0 auto 40px",
                    }}
                >
                    Admissions are open for 2026–27. Join 3,000+ students already shaping
                    their futures at JG University, Ahmedabad. Secure your seat today.
                </motion.p>

                {/* ── CTA Buttons ──────────────────────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.26, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
                >
                    {/* Apply Now — Champagne Gold gradient, dark navy text */}
                    <button
                        className="flex items-center justify-center gap-2 focus:outline-none
                       focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                        style={{
                            background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_D} 100%)`,
                            color: NAVY,
                            fontWeight: 700,
                            fontSize: "15px",
                            padding: "15px 32px",
                            borderRadius: "12px",
                            boxShadow: `0 4px 22px rgba(212,175,55,0.42)`,
                            transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            const el = e.currentTarget as HTMLElement;
                            el.style.boxShadow = `0 6px 32px rgba(212,175,55,0.65)`;
                            el.style.transform = "scale(1.04) translateY(-2px)";
                        }}
                        onMouseLeave={(e) => {
                            const el = e.currentTarget as HTMLElement;
                            el.style.boxShadow = `0 4px 22px rgba(212,175,55,0.42)`;
                            el.style.transform = "scale(1) translateY(0)";
                        }}
                    >
                        Apply Now
                        <ArrowRight className="w-4 h-4" />
                    </button>

                    {/* Download Brochure — outline, gold border + gold text, links to PDF */}
                    <a
                        href="/Brochure_2025_NEW.pdf"
                        download
                        className="btn-outline-gold flex items-center justify-center gap-2 focus:outline-none
                       focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                        style={{
                            fontSize: "15px",
                            padding: "15px 32px",
                            borderRadius: "12px",
                            textDecoration: "none",
                        }}
                    >
                        <Download className="w-4 h-4" />
                        Download Brochure
                    </a>
                </motion.div>

                {/* ── Trust badges ─────────────────────────────────────────────── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.38, ease: "easeOut" }}
                    className="flex flex-wrap items-center justify-center gap-3"
                >
                    {BADGES.map((badge) => (
                        <span
                            key={badge}
                            className="text-xs font-semibold px-4 py-2 rounded-full"
                            style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.10)",
                                color: "#94a3b8",
                            }}
                        >
                            {badge}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
