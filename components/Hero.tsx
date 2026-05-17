"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    ArrowRight, Play, MapPin, ChevronDown,
    TrendingUp, Users, BookOpen, Calendar,
    Trophy, CheckCircle, Star,
} from "lucide-react";

/* ─── Palette constants ──────────────────────────────────────────────────── */
const NAVY = "#0f172a";
const NAVY2 = "#131e35";
const GOLD = "#d4af37";
const GOLD_L = "#f0d060";
const GOLD_D = "#a8891e";

/* ═══════════════════════════════════════════════════════════════════════════
   PARTICLE FIELD — CLIENT-ONLY (Hydration Fix)
═══════════════════════════════════════════════════════════════════════════ */
interface Particle { id: number; w: number; h: number; left: number; top: number; dur: number; delay: number; op: number; }
function sr(s: number) { const x = Math.sin(s * 9301 + 49297) * 233280; return x - Math.floor(x); }
function mkP(n: number): Particle[] {
    return Array.from({ length: n }, (_, i) => ({
        id: i, w: sr(i * 5 + 1) * 4 + 2, h: sr(i * 5 + 2) * 4 + 2,
        left: sr(i * 5 + 3) * 100, top: sr(i * 5 + 4) * 100,
        dur: sr(i * 5 + 5) * 7 + 8, delay: sr(i * 5 + 6) * 7,
        op: sr(i * 5 + 7) * 0.10 + 0.05,
    }));
}
function ParticleField() {
    const [on, setOn] = useState(false);
    useEffect(() => { setOn(true); }, []);
    if (!on) return null;
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {mkP(20).map(p => (
                <div key={p.id} className="absolute rounded-full" style={{
                    width: `${p.w}px`, height: `${p.h}px`,
                    left: `${p.left}%`, top: `${p.top}%`,
                    background: GOLD, opacity: p.op,
                    animation: `drift ${p.dur}s ease-in-out infinite`,
                    animationDelay: `${p.delay}s`,
                }} />
            ))}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════════════════════
   STAT COUNTER
═══════════════════════════════════════════════════════════════════════════ */
function StatCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
    const [n, setN] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const go = useRef(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !go.current) {
                go.current = true;
                const step = (end / 1800) * 16; let cur = 0;
                const t = setInterval(() => { cur += step; if (cur >= end) { setN(end); clearInterval(t); } else setN(Math.floor(cur)); }, 16);
            }
        }, { threshold: 0.5 });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [end]);
    return (
        <span ref={ref} style={{
            background: `linear-gradient(135deg,${GOLD},${GOLD_L})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            fontWeight: 800, fontSize: "clamp(1.65rem,2.6vw,2.1rem)", fontVariantNumeric: "tabular-nums",
        }}>{n}{suffix}</span>
    );
}

const STATS = [
    { value: 17, suffix: "+", label: "Institutions", Icon: BookOpen },
    { value: 3000, suffix: "+", label: "Students", Icon: Users },
    { value: 50, suffix: "+", label: "Programs", Icon: TrendingUp },
    { value: 1965, suffix: "", label: "Est. Year", Icon: Calendar },
];

/* ═══════════════════════════════════════════════════════════════════════════
   FLOATING GLASS CARDS
═══════════════════════════════════════════════════════════════════════════ */
const glassStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(24px) saturate(180%)",
    WebkitBackdropFilter: "blur(24px) saturate(180%)",
    border: "1px solid rgba(255,255,255,0.20)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.36), inset 0 1px 0 rgba(255,255,255,0.12)",
    borderRadius: "16px",
};

function CardRanked() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.0, duration: 0.65, ease: "easeInOut" }}
            className="float-card-1 absolute bottom-6 left-0"
            style={{ ...glassStyle, padding: "14px 18px", minWidth: "210px" }}
        >
            <div className="flex items-center gap-3">
                <div style={{
                    width: "42px", height: "42px", borderRadius: "50%", flexShrink: 0,
                    background: `linear-gradient(135deg,${GOLD},${GOLD_D})`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: `0 4px 14px rgba(212,175,55,0.45)`,
                }}>
                    <Trophy style={{ width: "20px", height: "20px", color: "#0f172a" }} />
                </div>
                <div>
                    <p style={{
                        color: "#ffffff", fontWeight: 800, fontSize: "15px", lineHeight: 1.2,
                        fontFamily: "Georgia,'Times New Roman',serif", letterSpacing: "-0.01em"
                    }}>Ranked #1</p>
                    <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "11px", marginTop: "2px", fontWeight: 500 }}>
                        in Gujarat · NAAC Accredited
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

function CardUGC() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.65, ease: "easeInOut" }}
            className="float-card-2 absolute top-6 right-0"
            style={{
                ...glassStyle, padding: "14px 18px",
                border: `1px solid rgba(212,175,55,0.45)`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.36),0 0 0 1px rgba(212,175,55,0.18),inset 0 1px 0 rgba(255,255,255,0.12)`,
            }}
        >
            <div className="flex items-center gap-3">
                <div style={{
                    width: "38px", height: "38px", borderRadius: "50%", flexShrink: 0,
                    border: `2px solid ${GOLD}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(212,175,55,0.12)",
                }}>
                    <CheckCircle style={{ width: "18px", height: "18px", color: GOLD }} />
                </div>
                <div>
                    <p style={{ color: GOLD, fontWeight: 700, fontSize: "11px", letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: "2px" }}>Certified</p>
                    <p style={{ color: "#ffffff", fontWeight: 700, fontSize: "13.5px", lineHeight: 1.2 }}>UGC Approved</p>
                    <p style={{ color: "rgba(255,255,255,0.50)", fontSize: "10.5px", marginTop: "2px" }}>Govt. of India</p>
                </div>
            </div>
        </motion.div>
    );
}

function CardRating() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 18, scale: 0.92 }} animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.65, ease: "easeInOut" }}
            className="float-card-3 absolute right-0"
            style={{ ...glassStyle, padding: "14px 18px", top: "40%", minWidth: "160px" }}
        >
            <div className="flex items-center gap-1" style={{ marginBottom: "8px" }}>
                {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} style={{ width: "14px", height: "14px", color: GOLD, fill: GOLD }} />
                ))}
            </div>
            <p style={{ color: "#ffffff", fontWeight: 800, fontSize: "22px", lineHeight: 1, letterSpacing: "-0.02em", marginBottom: "4px" }}>
                4.9<span style={{ fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.55)" }}>/5.0</span>
            </p>
            <p style={{ color: "rgba(255,255,255,0.50)", fontSize: "10.5px", fontWeight: 500 }}>Student Rating</p>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "10px", marginTop: "2px" }}>Based on 2,400+ reviews</p>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════════════════════════
   NETWORK NODES — floating geometric nodes with connecting lines
   Replaces the static logo inside the sphere
═══════════════════════════════════════════════════════════════════════════ */

/* Node positions relative to sphere center (268×268 sphere, center = 134,134) */
const NODES = [
    { id: 1, cx: 134, cy: 134, r: 5, anim: "nodeFloat1", dur: "5.2s", delay: "0s", bright: true }, // center core
    { id: 2, cx: 90, cy: 80, r: 3.5, anim: "nodeFloat2", dur: "6.1s", delay: "0.4s", bright: false },
    { id: 3, cx: 178, cy: 88, r: 3, anim: "nodeFloat3", dur: "4.8s", delay: "1.0s", bright: false },
    { id: 4, cx: 72, cy: 155, r: 3, anim: "nodeFloat4", dur: "5.6s", delay: "0.7s", bright: false },
    { id: 5, cx: 185, cy: 162, r: 3.5, anim: "nodeFloat5", dur: "6.4s", delay: "1.3s", bright: false },
    { id: 6, cx: 110, cy: 195, r: 2.5, anim: "nodeFloat6", dur: "5.0s", delay: "0.2s", bright: false },
    { id: 7, cx: 158, cy: 198, r: 2.5, anim: "nodeFloat1", dur: "4.6s", delay: "1.6s", bright: false },
];

/* Edges connecting nodes (pairs of node ids) */
const EDGES = [
    [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7],
    [2, 3], [4, 6], [5, 7], [3, 5], [2, 4],
];

function NetworkCore() {
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ borderRadius: "50%" }}>
            <svg
                width="268" height="268"
                viewBox="0 0 268 268"
                style={{ position: "absolute", inset: 0, overflow: "visible" }}
                aria-hidden="true"
            >
                {/* Connection lines */}
                {EDGES.map(([a, b], i) => {
                    const na = NODES.find(n => n.id === a)!;
                    const nb = NODES.find(n => n.id === b)!;
                    return (
                        <line key={i}
                            x1={na.cx} y1={na.cy} x2={nb.cx} y2={nb.cy}
                            stroke={`rgba(212,175,55,0.22)`}
                            strokeWidth="0.8"
                            strokeLinecap="round"
                        />
                    );
                })}

                {/* Nodes */}
                {NODES.map(node => (
                    <g key={node.id} style={{
                        animation: `${node.anim} ${node.dur} ease-in-out infinite`,
                        animationDelay: node.delay,
                        transformOrigin: `${node.cx}px ${node.cy}px`,
                    }}>
                        {/* Outer glow ring */}
                        <circle
                            cx={node.cx} cy={node.cy}
                            r={node.bright ? 14 : node.r * 2.8}
                            fill={`rgba(212,175,55,${node.bright ? 0.12 : 0.07})`}
                        />
                        {/* Node dot */}
                        <circle
                            cx={node.cx} cy={node.cy}
                            r={node.r}
                            fill={node.bright ? GOLD : `rgba(212,175,55,0.75)`}
                            style={node.bright ? { filter: `drop-shadow(0 0 6px ${GOLD})` } : undefined}
                        />
                    </g>
                ))}
            </svg>

            {/* Central pulsing core — layered radial glow */}
            <div
                className="pulse-core absolute rounded-full"
                style={{
                    width: "22px", height: "22px",
                    background: `radial-gradient(circle, #ffffff 0%, ${GOLD} 40%, ${GOLD_D} 100%)`,
                    borderRadius: "50%",
                    zIndex: 2,
                }}
            />
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════════════════════
   GLASS SPHERE — glassmorphism shell + glowing core + network
═══════════════════════════════════════════════════════════════════════════ */
function GlassSphere() {
    return (
        <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: "460px" }}>

            {/* Ambient glow */}
            <div aria-hidden="true" className="absolute pointer-events-none" style={{
                width: "360px", height: "360px", borderRadius: "50%",
                background: `radial-gradient(circle,rgba(212,175,55,0.18) 0%,rgba(212,175,55,0.04) 50%,transparent 72%)`,
                filter: "blur(32px)", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
            }} />

            {/* Sphere shell */}
            <div className="float-anim relative flex-shrink-0" style={{
                width: "268px", height: "268px", borderRadius: "50%",
                background: `radial-gradient(circle at 34% 30%,
          rgba(255,255,255,0.18) 0%,
          rgba(212,175,55,0.14) 20%,
          rgba(19,30,53,0.88)   52%,
          rgba(15,23,42,0.97)   100%)`,
                border: `1px solid rgba(212,175,55,0.45)`,
                boxShadow: `
          0 0 0 1px rgba(255,255,255,0.08) inset,
          0 28px 72px rgba(0,0,0,0.60),
          0 0 64px rgba(212,175,55,0.24),
          inset 0 -18px 36px rgba(0,0,0,0.44),
          inset 0 18px 36px rgba(255,255,255,0.06)`,
                overflow: "hidden",
            }}>
                {/* Specular highlight */}
                <div aria-hidden="true" className="absolute rounded-full" style={{
                    width: "52%", height: "52%", top: "8%", left: "10%",
                    background: "radial-gradient(circle,rgba(255,255,255,0.18) 0%,transparent 70%)",
                    animation: "shimmer 8s ease-in-out infinite",
                    pointerEvents: "none",
                }} />

                {/* Network + glowing core */}
                <NetworkCore />

                {/* Equator orbit ring */}
                <div aria-hidden="true" className="absolute inset-0" style={{
                    borderRadius: "50%", border: `1px solid rgba(212,175,55,0.30)`,
                    transform: "rotateX(72deg)", animation: "orbit 14s linear infinite",
                    pointerEvents: "none",
                }} />

                {/* Outer orbit ring */}
                <div aria-hidden="true" className="absolute" style={{
                    width: "132%", height: "132%", top: "-16%", left: "-16%",
                    borderRadius: "50%", border: `1px solid rgba(212,175,55,0.15)`,
                    transform: "rotateX(62deg) rotateZ(28deg)", animation: "orbit 20s linear infinite reverse",
                    pointerEvents: "none",
                }} />
            </div>

            {/* Thin outer gold ring */}
            <div aria-hidden="true" className="absolute pointer-events-none" style={{
                width: "290px", height: "290px", borderRadius: "50%",
                border: `1px solid rgba(212,175,55,0.22)`,
                top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                boxShadow: `0 0 24px rgba(212,175,55,0.12)`,
            }} />

            <CardRanked />
            <CardUGC />
            <CardRating />
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HERO SECTION
═══════════════════════════════════════════════════════════════════════════ */
export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex flex-col overflow-hidden"
            style={{
                backgroundImage: `
          radial-gradient(circle, rgba(212,175,55,0.07) 1px, transparent 1px),
          radial-gradient(ellipse 90% 70% at 75% 35%, rgba(212,175,55,0.09) 0%, transparent 60%),
          radial-gradient(ellipse 55% 75% at 5% 85%, rgba(59,130,246,0.05) 0%, transparent 55%),
          linear-gradient(170deg, ${NAVY} 0%, ${NAVY2} 50%, ${NAVY} 100%)`,
                backgroundSize: "46px 46px, auto, auto, auto",
            }}
        >
            <ParticleField />

            {/* Bottom fade */}
            <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{ height: "120px", background: `linear-gradient(to top,${NAVY} 0%,transparent 100%)`, zIndex: 5 }}
            />

            {/* ── CONTENT — z-index 20 so it's always above decorative layers ── */}
            <div className="relative flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full
                      px-4 sm:px-6 lg:px-8 pt-28 pb-8 lg:pt-32 lg:pb-12"
                style={{ zIndex: 20 }}
            >
                {/* Split-screen grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10 lg:mb-14">

                    {/* ── LEFT: Text ─────────────────────────────────────────────── */}
                    <div className="lg:col-span-6 flex flex-col items-start" style={{ position: "relative", zIndex: 20 }}>

                        {/* Admissions badge */}
                        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.05, ease: "easeInOut" }} style={{ marginBottom: "24px" }}>
                            <span className="inline-flex items-center gap-2.5" style={{
                                padding: "8px 16px", borderRadius: "999px",
                                background: "rgba(212,175,55,0.12)", border: `1px solid rgba(212,175,55,0.40)`,
                                color: GOLD, fontSize: "13px", fontWeight: 600,
                            }}>
                                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{
                                    background: "#4ADE80", animation: "livePulse 2s ease-in-out infinite",
                                }} />
                                Admissions Open 2026–27 🎓
                            </span>
                        </motion.div>

                        {/* ── HEADLINE ───────────────────────────────────────────────
                FIX: position:relative + z-index:20 ensures the h1 is
                always above any decorative background divs.
                "Future" uses a gold text-shadow glow instead of
                background-clip (which can be obscured by parent overflow).
            ─────────────────────────────────────────────────────────── */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.15, ease: "easeInOut" }}
                            style={{
                                position: "relative",
                                zIndex: 20,
                                fontSize: "clamp(2.3rem,4.8vw,3.7rem)",
                                fontWeight: 800,
                                lineHeight: 1.1,
                                letterSpacing: "-0.02em",
                                marginBottom: "20px",
                                color: "#ffffff",
                            }}
                        >
                            {/* "Shape Your " — pure white */}
                            <span style={{ color: "#ffffff" }}>Shape Your </span>

                            {/* "Future" — Champagne Gold with soft glow underline
                  Using color + textShadow instead of background-clip
                  so it's 100% visible regardless of parent stacking */}
                            <span style={{
                                color: GOLD,
                                fontWeight: 900,
                                /* Soft gold glow behind the word */
                                textShadow: `0 0 32px rgba(212,175,55,0.55), 0 0 8px rgba(212,175,55,0.30)`,
                                /* Subtle gold underline via border-bottom on inline element */
                                borderBottom: `2px solid rgba(212,175,55,0.50)`,
                                paddingBottom: "2px",
                            }}>
                                Future
                            </span>

                            <br />

                            {/* "at JG University" — pure white, weight 900 */}
                            <span style={{ color: "#ffffff" }}>at JG </span>
                            <span style={{
                                color: "#ffffff",
                                fontWeight: 900,
                                textShadow: "0 0 40px rgba(255,255,255,0.18)",
                            }}>
                                University
                            </span>
                        </motion.h1>

                        {/* Subtext */}
                        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.25, ease: "easeInOut" }}
                            style={{
                                position: "relative", zIndex: 20,
                                fontSize: "clamp(0.88rem,1.4vw,1rem)", color: "#94a3b8",
                                lineHeight: 1.78, marginBottom: "20px", maxWidth: "500px",
                            }}
                        >
                            A UGC-approved, tech-driven university offering future-ready programs in
                            Business, Technology, Law &amp; Science —{" "}
                            <span style={{ color: "#ffffff", fontWeight: 600 }}>Ahmedabad, Gujarat.</span>
                        </motion.p>

                        {/* Location */}
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.33, ease: "easeInOut" }}
                            className="flex items-center gap-2"
                            style={{ marginBottom: "32px", position: "relative", zIndex: 20 }}
                        >
                            <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: GOLD }} />
                            <span style={{ color: "#64748b", fontSize: "13px", fontWeight: 500 }}>
                                Ahmedabad, Gujarat, India · UGC Approved University
                            </span>
                        </motion.div>

                        {/* CTA buttons */}
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.42, ease: "easeInOut" }}
                            className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto"
                            style={{ position: "relative", zIndex: 20 }}
                        >
                            <button
                                onClick={() => document.querySelector("#programs")?.scrollIntoView({ behavior: "smooth" })}
                                className="btn-gold flex items-center justify-center gap-2 focus:outline-none"
                                style={{ fontSize: "14px", padding: "14px 28px", borderRadius: "12px" }}
                            >
                                Explore Programs <ArrowRight className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => document.querySelector("#campus")?.scrollIntoView({ behavior: "smooth" })}
                                className="btn-outline flex items-center justify-center gap-2 focus:outline-none"
                                style={{ fontSize: "14px", padding: "14px 28px", borderRadius: "12px", fontWeight: 600 }}
                            >
                                <Play className="w-4 h-4 fill-white" /> Campus Tour
                            </button>
                        </motion.div>
                    </div>

                    {/* ── RIGHT: Glass Sphere ─────────────────────────────────────── */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.28, ease: "easeInOut" }}
                        className="lg:col-span-6 relative"
                        style={{ minHeight: "460px", zIndex: 10 }}
                    >
                        <GlassSphere />
                    </motion.div>
                </div>

                {/* ── STATS BAR ──────────────────────────────────────────────────── */}
                <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6, ease: "easeInOut" }}
                    className="rounded-2xl"
                    style={{
                        position: "relative", zIndex: 20,
                        background: "rgba(255,255,255,0.04)",
                        border: `1px solid rgba(212,175,55,0.18)`,
                        backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
                        padding: "20px 24px",
                    }}
                >
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-2">
                        {STATS.map((s, i) => (
                            <div key={s.label} className="flex items-center gap-3" style={{
                                borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none",
                                paddingRight: i < STATS.length - 1 ? "12px" : 0,
                            }}>
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: "rgba(212,175,55,0.12)" }}>
                                    <s.Icon className="w-4 h-4" style={{ color: GOLD }} />
                                </div>
                                <div className="flex flex-col leading-none">
                                    <StatCounter end={s.value} suffix={s.suffix} />
                                    <span style={{ color: "#64748b", fontSize: "11.5px", fontWeight: 500, marginTop: "4px", letterSpacing: "0.03em" }}>
                                        {s.label}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.8 }}
                onClick={() => document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" })}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 focus:outline-none"
                style={{ zIndex: 20 }}
                aria-label="Scroll down"
            >
                <span style={{ color: "#475569", fontSize: "10px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
                <div style={{ animation: "scrollBounce 1.9s ease-in-out infinite" }}>
                    <ChevronDown className="w-4 h-4" style={{ color: "#475569" }} />
                </div>
            </motion.button>
        </section>
    );
}
