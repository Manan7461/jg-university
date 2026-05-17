"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/* ─── Gallery images with captions ──────────────────────────────────────── */
const IMAGES = [
    {
        src: "/Heroimage1.webp",
        caption: "State-of-the-Art Infrastructure for Modern Learning.",
        alt: "JG University modern infrastructure",
    },
    {
        src: "/Heroimage2.webp",
        caption: "Fostering Innovation through Collaborative Spaces.",
        alt: "JG University collaborative innovation spaces",
    },
    {
        src: "/Heroimage3.webp",
        caption: "A Vibrant Campus Life and Cultural Diversity.",
        alt: "JG University vibrant campus life",
    },
    {
        src: "/Heroimage4.webp",
        caption: "World-Class Libraries and Research Facilities.",
        alt: "JG University library and research",
    },
    {
        src: "/Heroimage5.webp",
        caption: "Empowering Students for Global Career Success.",
        alt: "JG University global career success",
    },
];

/* Duplicate for seamless infinite marquee */
const MARQUEE_ITEMS = [...IMAGES, ...IMAGES];

/* ─── Single gallery card ────────────────────────────────────────────────── */
function GalleryCard({ src, caption, alt }: { src: string; caption: string; alt: string }) {
    return (
        <div
            className="gallery-img-wrap flex-shrink-0 rounded-2xl overflow-hidden relative cursor-pointer"
            style={{
                width: "340px",
                height: "240px",
                boxShadow: "0 8px 32px rgba(15,23,42,0.18)",
            }}
        >
            <Image
                src={src}
                alt={alt}
                fill
                className="object-cover"
                sizes="340px"
            />
            {/* Dark gradient overlay at bottom */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(to top, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.30) 45%, transparent 100%)",
                }}
            />
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 px-5 py-4">
                <p
                    style={{
                        color: "#ffffff",
                        fontSize: "13.5px",
                        fontWeight: 600,
                        lineHeight: 1.45,
                        textShadow: "0 1px 4px rgba(0,0,0,0.5)",
                    }}
                >
                    {caption}
                </p>
            </div>
            {/* Gold bottom accent line */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[3px]"
                style={{ background: "linear-gradient(90deg, #d4af37, #f0d060, #d4af37)" }}
            />
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════════════════════
   GALLERY SECTION
═══════════════════════════════════════════════════════════════════════════ */
export default function Gallery() {
    return (
        <section
            id="gallery"
            className="overflow-hidden"
            style={{
                background: "#f8fafc",
                paddingTop: "80px",
                paddingBottom: "80px",
            }}
        >
            {/* Section header */}
            <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="text-center px-4 mb-12"
            >
                {/* Label */}
                <div className="flex items-center justify-center gap-3 mb-4">
                    <div
                        className="h-px w-10 rounded-full"
                        style={{ background: "#d4af37" }}
                    />
                    <span
                        style={{
                            color: "#d4af37",
                            fontSize: "12px",
                            fontWeight: 700,
                            letterSpacing: "0.16em",
                            textTransform: "uppercase",
                        }}
                    >
                        Campus Life
                    </span>
                    <div
                        className="h-px w-10 rounded-full"
                        style={{ background: "#d4af37" }}
                    />
                </div>

                <h2
                    style={{
                        color: "#0f172a",
                        fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                        fontWeight: 800,
                        lineHeight: 1.15,
                        letterSpacing: "-0.02em",
                        marginBottom: "12px",
                    }}
                >
                    Experience JG{" "}
                    <span
                        style={{
                            background: "linear-gradient(135deg, #d4af37 20%, #f0d060 80%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        University
                    </span>
                </h2>
                <p
                    style={{
                        color: "#64748b",
                        fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
                        maxWidth: "520px",
                        margin: "0 auto",
                        lineHeight: 1.7,
                    }}
                >
                    A world-class campus designed to inspire learning, collaboration, and
                    personal growth at every step.
                </p>
            </motion.div>

            {/* ── Infinite marquee ─────────────────────────────────────────────── */}
            <div className="relative">
                {/* Left fade */}
                <div
                    className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
                    style={{ background: "linear-gradient(to right, #f8fafc, transparent)" }}
                />
                {/* Right fade */}
                <div
                    className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
                    style={{ background: "linear-gradient(to left, #f8fafc, transparent)" }}
                />

                {/* Scrolling track */}
                <div className="flex overflow-hidden">
                    <div
                        className="marquee-track flex gap-5"
                        style={{ paddingLeft: "20px" }}
                    >
                        {MARQUEE_ITEMS.map((img, i) => (
                            <GalleryCard key={i} {...img} />
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Static grid fallback for reduced-motion / accessibility ─────── */}
            <noscript>
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                    {IMAGES.map((img) => (
                        <GalleryCard key={img.src} {...img} />
                    ))}
                </div>
            </noscript>
        </section>
    );
}
