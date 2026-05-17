"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
    {
        id: 1,
        quote:
            "JG University completely transformed my perspective on business. The MBA program here is not just about textbooks — it's about real-world problem solving. I landed a role at a Fortune 500 company within 3 months of graduating.",
        name: "Priya Sharma",
        course: "MBA — Marketing",
        year: "2024",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        rating: 5,
        company: "Deloitte India",
    },
    {
        id: 2,
        quote:
            "The B.Tech program in AI/ML at JG University is exceptional. The faculty are industry veterans who bring real projects into the classroom. The labs are state-of-the-art and the placement support is outstanding.",
        name: "Arjun Patel",
        course: "B.Tech — AI/ML",
        year: "2024",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        rating: 5,
        company: "Google India",
    },
    {
        id: 3,
        quote:
            "Choosing JG University for my BCA was the best decision of my life. The curriculum is constantly updated to match industry needs. I got placed at a top IT firm before even completing my final semester.",
        name: "Meera Joshi",
        course: "BCA — Computer Applications",
        year: "2023",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        rating: 5,
        company: "Infosys",
    },
    {
        id: 4,
        quote:
            "The LL.B. program at JG University gave me a solid foundation in both theoretical law and practical courtroom skills. The moot court competitions and internship opportunities are unmatched in Gujarat.",
        name: "Rahul Mehta",
        course: "LL.B. — Law",
        year: "2023",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        rating: 5,
        company: "High Court of Gujarat",
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const startAutoPlay = () => {
        autoPlayRef.current = setInterval(() => {
            setDirection(1);
            setCurrent((prev) => (prev + 1) % testimonials.length);
        }, 5000);
    };

    useEffect(() => {
        startAutoPlay();
        return () => {
            if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        };
    }, []);

    const goTo = (index: number) => {
        if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        setDirection(index > current ? 1 : -1);
        setCurrent(index);
        startAutoPlay();
    };

    const prev = () => {
        if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        setDirection(-1);
        setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        startAutoPlay();
    };

    const next = () => {
        if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        setDirection(1);
        setCurrent((prev) => (prev + 1) % testimonials.length);
        startAutoPlay();
    };

    const slideVariants = {
        enter: (dir: number) => ({
            x: dir > 0 ? 80 : -80,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: "easeOut" as const },
        },
        exit: (dir: number) => ({
            x: dir > 0 ? -80 : 80,
            opacity: 0,
            transition: { duration: 0.3 },
        }),
    };

    const t = testimonials[current];

    return (
        <section
            id="testimonials"
            className="py-20 lg:py-28"
            style={{ background: "#F8F9FA" }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="w-8 h-0.5 rounded-full" style={{ background: "#F5A623" }} />
                        <span
                            className="text-sm font-bold tracking-widest uppercase"
                            style={{ color: "#F5A623" }}
                        >
                            Student Stories
                        </span>
                        <div className="w-8 h-0.5 rounded-full" style={{ background: "#F5A623" }} />
                    </div>
                    <h2
                        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight"
                        style={{ color: "#0A1628" }}
                    >
                        What Our{" "}
                        <span
                            style={{
                                background: "linear-gradient(135deg, #F5A623, #D4891A)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Students Say
                        </span>
                    </h2>
                    <p className="text-base lg:text-lg max-w-xl mx-auto" style={{ color: "#6B7280" }}>
                        Real stories from real students who shaped their futures at JG University.
                    </p>
                </motion.div>

                {/* Testimonial Carousel */}
                <div className="relative max-w-4xl mx-auto">
                    {/* Main card */}
                    <div
                        className="relative overflow-hidden rounded-3xl p-8 sm:p-12 shadow-xl"
                        style={{
                            background: "white",
                            border: "1px solid rgba(10,22,40,0.06)",
                            minHeight: "320px",
                        }}
                    >
                        {/* Large quote mark */}
                        <div
                            className="absolute top-6 right-8 text-8xl font-serif leading-none select-none"
                            style={{ color: "rgba(245,166,35,0.12)", fontFamily: "Georgia, serif" }}
                        >
                            ❝
                        </div>

                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={current}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                            >
                                {/* Stars */}
                                <div className="flex gap-1 mb-6">
                                    {Array.from({ length: t.rating }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-4 h-4 fill-current"
                                            style={{ color: "#F5A623" }}
                                        />
                                    ))}
                                </div>

                                {/* Quote */}
                                <blockquote
                                    className="text-base sm:text-lg leading-relaxed mb-8 relative z-10"
                                    style={{ color: "#374151" }}
                                >
                                    "{t.quote}"
                                </blockquote>

                                {/* Student info */}
                                <div className="flex items-center gap-4">
                                    <div className="relative">
                                        <Image
                                            src={t.avatar}
                                            alt={t.name}
                                            width={56}
                                            height={56}
                                            className="w-14 h-14 rounded-full object-cover"
                                            unoptimized
                                        />
                                        <div
                                            className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                                            style={{ background: "#F5A623" }}
                                        >
                                            <Quote className="w-2.5 h-2.5 text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="font-bold text-base" style={{ color: "#0A1628" }}>
                                            {t.name}
                                        </p>
                                        <p className="text-sm" style={{ color: "#6B7280" }}>
                                            {t.course} · Class of {t.year}
                                        </p>
                                        <p className="text-xs font-semibold mt-0.5" style={{ color: "#F5A623" }}>
                                            Now at {t.company}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-8">
                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goTo(i)}
                                    className="rounded-full transition-all duration-300"
                                    style={{
                                        width: i === current ? "24px" : "8px",
                                        height: "8px",
                                        background: i === current ? "#F5A623" : "rgba(10,22,40,0.2)",
                                    }}
                                    aria-label={`Go to testimonial ${i + 1}`}
                                />
                            ))}
                        </div>

                        {/* Arrow buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={prev}
                                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                style={{
                                    background: "white",
                                    border: "1.5px solid rgba(10,22,40,0.12)",
                                    boxShadow: "0 2px 8px rgba(10,22,40,0.08)",
                                }}
                                aria-label="Previous testimonial"
                            >
                                <ChevronLeft className="w-4 h-4" style={{ color: "#0A1628" }} />
                            </button>
                            <button
                                onClick={next}
                                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                style={{
                                    background: "#0A1628",
                                    boxShadow: "0 2px 8px rgba(10,22,40,0.2)",
                                }}
                                aria-label="Next testimonial"
                            >
                                <ChevronRight className="w-4 h-4 text-white" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mini cards row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12"
                >
                    {testimonials.map((t, i) => (
                        <button
                            key={t.id}
                            onClick={() => goTo(i)}
                            className="testimonial-card rounded-2xl p-4 text-left transition-all duration-300"
                            style={{
                                background: i === current ? "white" : "rgba(255,255,255,0.6)",
                                border: `1.5px solid ${i === current ? "#F5A623" : "rgba(10,22,40,0.06)"}`,
                                boxShadow:
                                    i === current
                                        ? "0 8px 24px rgba(245,166,35,0.15)"
                                        : "0 2px 8px rgba(10,22,40,0.04)",
                            }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <Image
                                    src={t.avatar}
                                    alt={t.name}
                                    width={32}
                                    height={32}
                                    className="w-8 h-8 rounded-full object-cover"
                                    unoptimized
                                />
                                <div>
                                    <p className="text-xs font-bold" style={{ color: "#0A1628" }}>
                                        {t.name}
                                    </p>
                                    <p className="text-xs" style={{ color: "#9CA3AF" }}>
                                        {t.year}
                                    </p>
                                </div>
                            </div>
                            <p className="text-xs leading-relaxed line-clamp-2" style={{ color: "#6B7280" }}>
                                {t.course}
                            </p>
                        </button>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

