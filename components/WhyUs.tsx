"use client";

import { motion } from "framer-motion";
import { Globe, Briefcase, Cpu, Plane, TrendingUp, Shield } from "lucide-react";

const strengths = [
    {
        icon: Globe,
        stat: "50+",
        title: "Interdisciplinary Approach",
        description:
            "Programs that blend multiple disciplines — technology, business, law, and science — to create well-rounded professionals.",
        color: "#3B82F6",
    },
    {
        icon: Briefcase,
        stat: "500+",
        title: "Industry Connections & Placements",
        description:
            "Strong ties with 500+ companies ensure our graduates land roles at top organizations across India and globally.",
        color: "#F5A623",
    },
    {
        icon: Cpu,
        stat: "100%",
        title: "Tech-Driven Learning",
        description:
            "Smart classrooms, AI-powered labs, and digital-first curriculum prepare students for the technology-driven future.",
        color: "#8B5CF6",
    },
    {
        icon: Plane,
        stat: "20+",
        title: "Global Exposure",
        description:
            "International exchange programs, global certifications, and partnerships with universities across 20+ countries.",
        color: "#10B981",
    },
    {
        icon: TrendingUp,
        stat: "95%",
        title: "Placement Rate",
        description:
            "Our dedicated placement cell ensures 95% of eligible students secure meaningful employment within 6 months.",
        color: "#EF4444",
    },
    {
        icon: Shield,
        stat: "60+",
        title: "Years of Excellence",
        description:
            "Over six decades of academic excellence under the ASIA Charitable Trust, shaping generations of leaders.",
        color: "#F59E0B",
    },
];

const viewportOpts = { once: true, margin: "-80px" as const };

export default function WhyUs() {
    return (
        <section
            id="campus"
            className="py-20 lg:py-28 relative overflow-hidden"
            style={{ background: "#0A1628" }}
        >
            {/* Background decorations */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage:
                        "radial-gradient(circle, rgba(245,166,35,0.05) 1px, transparent 1px)",
                    backgroundSize: "50px 50px",
                }}
            />
            <div
                className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)",
                }}
            />
            <div
                className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOpts}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="w-8 h-0.5 rounded-full" style={{ background: "#F5A623" }} />
                        <span
                            className="text-sm font-bold tracking-widest uppercase"
                            style={{ color: "#F5A623" }}
                        >
                            Why Choose Us
                        </span>
                        <div className="w-8 h-0.5 rounded-full" style={{ background: "#F5A623" }} />
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
                        Why{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #F5A623, #FFD166)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            JG University?
                        </span>
                    </h2>
                    <p className="text-base lg:text-lg max-w-2xl mx-auto" style={{ color: "#94A3B8" }}>
                        We don't just educate — we transform. Here's what sets JG University apart from the
                        rest.
                    </p>
                </motion.div>

                {/* Strength Cards — Bento Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {strengths.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={viewportOpts}
                            transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
                            className="card-tilt rounded-2xl p-6 cursor-default group"
                            style={{
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            {/* Icon + Stat row */}
                            <div className="flex items-start justify-between mb-4">
                                <div
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                                    style={{ background: `${item.color}20` }}
                                >
                                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                                </div>
                                <span
                                    className="text-3xl font-extrabold"
                                    style={{
                                        background: `linear-gradient(135deg, ${item.color}, ${item.color}99)`,
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                    }}
                                >
                                    {item.stat}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>

                            {/* Description */}
                            <p className="text-sm leading-relaxed" style={{ color: "#94A3B8" }}>
                                {item.description}
                            </p>

                            {/* Bottom accent line */}
                            <div
                                className="mt-5 h-0.5 rounded-full w-0 group-hover:w-full transition-all duration-500"
                                style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Bottom stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                    className="mt-16 rounded-2xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-6"
                    style={{
                        background: "rgba(245,166,35,0.08)",
                        border: "1px solid rgba(245,166,35,0.2)",
                    }}
                >
                    {[
                        { value: "17+", label: "Institutions" },
                        { value: "200+", label: "Expert Faculty" },
                        { value: "3000+", label: "Active Students" },
                        { value: "500+", label: "Hiring Partners" },
                    ].map((item) => (
                        <div key={item.label} className="text-center">
                            <div
                                className="text-3xl lg:text-4xl font-extrabold mb-1"
                                style={{
                                    background: "linear-gradient(135deg, #F5A623, #FFD166)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                {item.value}
                            </div>
                            <div className="text-sm font-medium" style={{ color: "#94A3B8" }}>
                                {item.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
