"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, Globe, ArrowRight } from "lucide-react";
import Image from "next/image";

const features = [
    {
        icon: BookOpen,
        title: "Industry-Relevant Curriculum",
        desc: "Programs designed with industry leaders to ensure graduates are job-ready from day one.",
    },
    {
        icon: Users,
        title: "Expert Faculty",
        desc: "Learn from 200+ experienced professors, industry practitioners, and research scholars.",
    },
    {
        icon: Globe,
        title: "Global Exposure",
        desc: "International collaborations, exchange programs, and global certifications for every student.",
    },
];

const achievements = [
    { label: "UGC Approved", icon: "🏛️" },
    { label: "NAAC Accredited", icon: "⭐" },
    { label: "Since 1965", icon: "📅" },
];

const viewportOpts = { once: true, margin: "-100px" as const };

export default function About() {
    return (
        <section id="about" className="py-20 lg:py-28" style={{ background: "#F8F9FA" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left: Image with overlays */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={viewportOpts}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="relative"
                    >
                        {/* Main image with angled clip */}
                        <div
                            className="relative overflow-hidden rounded-3xl shadow-2xl"
                            style={{
                                clipPath: "polygon(0 0, 100% 0, 100% 88%, 88% 100%, 0 100%)",
                            }}
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80"
                                alt="JG University Campus"
                                width={800}
                                height={600}
                                className="w-full h-80 lg:h-[480px] object-cover"
                                unoptimized
                            />
                            {/* Overlay gradient */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        "linear-gradient(to bottom right, rgba(10,22,40,0.3), transparent)",
                                }}
                            />
                        </div>

                        {/* Achievement badges */}
                        <div className="absolute -bottom-6 -right-4 sm:right-6 flex flex-col gap-3">
                            {achievements.map((item, i) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, scale: 0.8, x: 20 }}
                                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-lg"
                                    style={{
                                        background: "white",
                                        border: "1px solid rgba(245,166,35,0.3)",
                                    }}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    <span className="text-sm font-bold" style={{ color: "#0A1628" }}>
                                        {item.label}
                                    </span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Decorative elements */}
                        <div
                            className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl opacity-20"
                            style={{ background: "linear-gradient(135deg, #F5A623, #D4891A)" }}
                        />
                        <div
                            className="absolute -bottom-4 left-8 w-16 h-16 rounded-xl opacity-15"
                            style={{ background: "#0A1628" }}
                        />
                    </motion.div>

                    {/* Right: Content */}
                    <div>
                        {/* Section label */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={viewportOpts}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="flex items-center gap-3 mb-4"
                        >
                            <div className="w-8 h-0.5 rounded-full" style={{ background: "#F5A623" }} />
                            <span
                                className="text-sm font-bold tracking-widest uppercase"
                                style={{ color: "#F5A623" }}
                            >
                                About Us
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h2
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={viewportOpts}
                            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight gold-underline"
                            style={{ color: "#0A1628" }}
                        >
                            Knowledge{" "}
                            <span
                                style={{
                                    background: "linear-gradient(135deg, #F5A623, #D4891A)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Beyond Books
                            </span>
                        </motion.h2>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={viewportOpts}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                            className="text-base lg:text-lg leading-relaxed mb-4"
                            style={{ color: "#4A5568" }}
                        >
                            Founded under the ASIA Charitable Trust with a legacy of education since 1965, JG
                            University stands as a beacon of academic excellence in Gujarat. We are a UGC-approved
                            institution committed to nurturing future leaders through a blend of rigorous academics
                            and real-world application.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={viewportOpts}
                            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                            className="text-base leading-relaxed mb-8"
                            style={{ color: "#4A5568" }}
                        >
                            With 17+ institutions, 3+ schools, and 50+ programs spanning Business, Technology,
                            Law, and Science, we provide a holistic education ecosystem that prepares students for
                            the challenges of tomorrow.
                        </motion.p>

                        {/* Feature bullets */}
                        <div className="space-y-4 mb-8">
                            {features.map((feature, i) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={viewportOpts}
                                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                                    className="flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 hover:shadow-md"
                                    style={{ background: "white", border: "1px solid rgba(10,22,40,0.06)" }}
                                >
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ background: "rgba(245,166,35,0.12)" }}
                                    >
                                        <feature.icon className="w-5 h-5" style={{ color: "#F5A623" }} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm mb-1" style={{ color: "#0A1628" }}>
                                            {feature.title}
                                        </h4>
                                        <p className="text-sm leading-relaxed" style={{ color: "#6B7280" }}>
                                            {feature.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Learn More link */}
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={viewportOpts}
                            transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
                            onClick={() => {
                                document.querySelector("#programs")?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="flex items-center gap-2 font-bold text-sm group transition-all duration-300"
                            style={{ color: "#F5A623" }}
                        >
                            Learn More About JG University
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </motion.button>
                    </div>
                </div>
            </div>
        </section>
    );
}
