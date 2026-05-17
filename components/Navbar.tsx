"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Campus", href: "#campus" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
];

function smoothScroll(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("#home");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [menuOpen]);

    const handleLink = (href: string) => {
        setMenuOpen(false);
        setActiveLink(href);
        smoothScroll(href);
    };

    /* Navbar — Glassmorphism with champagne gold border */
    const navStyle: React.CSSProperties = {
        background: scrolled ? "rgba(15, 23, 42, 0.90)" : "rgba(15, 23, 42, 0.72)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid rgba(212, 175, 55, 0.28)",
        boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.35)" : "none",
        transition: "all 0.4s ease",
    };

    const drawerVariants = {
        hidden: { x: "100%", opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { type: "spring" as const, damping: 26, stiffness: 210 } },
        exit: { x: "100%", opacity: 0, transition: { duration: 0.26, ease: "easeInOut" as const } },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: 18 },
        visible: (i: number) => ({
            opacity: 1, x: 0,
            transition: { delay: i * 0.055, duration: 0.3, ease: "easeOut" as const },
        }),
    };

    return (
        <>
            {/* ── MAIN NAVBAR ─────────────────────────────────────────────────── */}
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                style={navStyle}
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-[70px] lg:h-[78px]">

                        {/* ── LOGO ──────────────────────────────────────────────────── */}
                        <button
                            onClick={() => handleLink("#home")}
                            className="flex items-center gap-3 focus:outline-none group flex-shrink-0"
                            aria-label="JG University — scroll to top"
                        >
                            <div
                                className="relative flex-shrink-0 transition-all duration-300 group-hover:scale-105"
                                style={{ width: "48px", height: "48px" }}
                            >
                                <Image
                                    src="/Logo.png"
                                    alt="JG University logo"
                                    width={48}
                                    height={48}
                                    className="w-full h-full object-contain"
                                    style={{
                                        filter: "drop-shadow(0 0 6px rgba(245,166,35,0.4))",
                                        transition: "filter 0.3s ease",
                                    }}
                                    priority
                                />
                            </div>

                            {/* Wordmark */}
                            <div className="flex flex-col leading-none select-none">
                                {/* "JG" — solid white, always visible */}
                                <div className="flex items-baseline gap-1">
                                    <span
                                        style={{
                                            color: "#FFFFFF",
                                            fontWeight: 800,
                                            fontSize: "18px",
                                            lineHeight: 1.2,
                                            letterSpacing: "-0.02em",
                                        }}
                                    >
                                        JG
                                    </span>
                                    {/* "University" — gold gradient */}
                                    <span
                                        style={{
                                            background: "linear-gradient(135deg, #F5A623 20%, #FFD166 80%)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            backgroundClip: "text",
                                            fontWeight: 800,
                                            fontSize: "18px",
                                            lineHeight: 1.2,
                                            letterSpacing: "-0.02em",
                                        }}
                                    >
                                        University
                                    </span>
                                </div>
                                <span
                                    style={{
                                        color: "rgba(245,166,35,0.72)",
                                        fontSize: "10px",
                                        fontWeight: 600,
                                        letterSpacing: "0.14em",
                                        textTransform: "uppercase",
                                        marginTop: "2px",
                                    }}
                                >
                                    Knowledge Beyond Books
                                </span>
                            </div>
                        </button>

                        {/* ── DESKTOP NAV LINKS ─────────────────────────────────────── */}
                        <div className="hidden md:flex items-center gap-0.5">
                            {NAV_LINKS.map((link) => {
                                const isActive = activeLink === link.href;
                                return (
                                    <button
                                        key={link.label}
                                        onClick={() => handleLink(link.href)}
                                        className="relative px-4 py-2.5 rounded-lg text-[13.5px] font-medium
                               transition-all duration-250 focus:outline-none
                               focus-visible:ring-1 focus-visible:ring-[#F5A623]"
                                        style={{
                                            color: isActive ? "#FFFFFF" : "rgba(203,213,225,0.9)",
                                            background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
                                        }}
                                        onMouseEnter={(e) => {
                                            if (!isActive) {
                                                (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
                                                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (!isActive) {
                                                (e.currentTarget as HTMLElement).style.color = "rgba(203,213,225,0.9)";
                                                (e.currentTarget as HTMLElement).style.background = "transparent";
                                            }
                                        }}
                                    >
                                        {link.label}
                                        {/* Gold underline — active or hover */}
                                        <span
                                            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all duration-300"
                                            style={{
                                                width: isActive ? "55%" : "0%",
                                                background: "#F5A623",
                                            }}
                                        />
                                    </button>
                                );
                            })}
                        </div>

                        {/* ── APPLY NOW CTA ─────────────────────────────────────────── */}
                        <div className="hidden md:flex items-center gap-3">
                            <div
                                style={{ width: "1px", height: "20px", background: "rgba(255,255,255,0.12)" }}
                                aria-hidden="true"
                            />
                            <button
                                onClick={() => handleLink("#admissions")}
                                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                                style={{
                                    background: "linear-gradient(135deg, #d4af37 0%, #a8891e 100%)",
                                    color: "#0f172a",
                                    fontWeight: 700,
                                    fontSize: "13.5px",
                                    padding: "10px 20px",
                                    borderRadius: "10px",
                                    letterSpacing: "0.02em",
                                    boxShadow: "0 4px 18px rgba(212,175,55,0.40)",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 28px rgba(212,175,55,0.62)";
                                    (e.currentTarget as HTMLElement).style.transform = "scale(1.04) translateY(-1px)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(212,175,55,0.40)";
                                    (e.currentTarget as HTMLElement).style.transform = "scale(1) translateY(0)";
                                }}
                            >
                                Apply Now
                            </button>
                        </div>

                        {/* ── MOBILE HAMBURGER ──────────────────────────────────────── */}
                        <button
                            className="md:hidden p-2 rounded-lg focus:outline-none transition-colors duration-200"
                            style={{ color: "#FFFFFF" }}
                            onClick={() => setMenuOpen((v) => !v)}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                {menuOpen ? (
                                    <motion.span key="x"
                                        initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}
                                    >
                                        <X className="w-6 h-6" />
                                    </motion.span>
                                ) : (
                                    <motion.span key="menu"
                                        initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}
                                    >
                                        <Menu className="w-6 h-6" />
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* ── MOBILE DRAWER ───────────────────────────────────────────────── */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            key="backdrop"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            transition={{ duration: 0.28 }}
                            className="fixed inset-0 z-40 md:hidden"
                            style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
                            onClick={() => setMenuOpen(false)}
                            aria-hidden="true"
                        />

                        <motion.aside
                            key="drawer"
                            variants={drawerVariants}
                            initial="hidden" animate="visible" exit="exit"
                            className="fixed top-0 right-0 bottom-0 z-50 w-[285px] md:hidden flex flex-col"
                            style={{
                                background: "rgba(10, 25, 47, 0.98)",
                                borderLeft: "1px solid rgba(245,166,35,0.22)",
                                backdropFilter: "blur(28px)",
                            }}
                            role="dialog" aria-modal="true" aria-label="Mobile navigation"
                        >
                            {/* Drawer header */}
                            <div
                                className="flex items-center justify-between px-5 py-4"
                                style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
                            >
                                <div className="flex items-center gap-3">
                                    <Image src="/Logo.png" alt="JG University logo" width={40} height={40} className="object-contain" />
                                    <div className="flex flex-col leading-none">
                                        <span style={{ color: "#FFFFFF", fontWeight: 700, fontSize: "15px" }}>JG University</span>
                                        <span style={{ color: "rgba(245,166,35,0.68)", fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "2px" }}>
                                            Ahmedabad, Gujarat
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setMenuOpen(false)}
                                    className="p-1.5 rounded-lg transition-colors"
                                    style={{ color: "#94A3B8" }}
                                    aria-label="Close menu"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Drawer links */}
                            <nav className="flex-1 overflow-y-auto py-5 px-4 space-y-1">
                                {NAV_LINKS.map((link, i) => {
                                    const isActive = activeLink === link.href;
                                    return (
                                        <motion.button
                                            key={link.label}
                                            custom={i}
                                            variants={itemVariants}
                                            initial="hidden" animate="visible"
                                            onClick={() => handleLink(link.href)}
                                            className="w-full text-left px-4 py-3 rounded-xl font-medium
                                 transition-all duration-200 flex items-center gap-3
                                 text-[14px] focus:outline-none"
                                            style={{
                                                color: isActive ? "#FFFFFF" : "rgba(203,213,225,0.85)",
                                                background: isActive ? "rgba(255,255,255,0.09)" : "transparent",
                                            }}
                                        >
                                            <span
                                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                                style={{ background: isActive ? "#F5A623" : "rgba(245,166,35,0.4)" }}
                                            />
                                            {link.label}
                                        </motion.button>
                                    );
                                })}
                            </nav>

                            {/* Drawer CTA */}
                            <div className="p-4 space-y-2" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                                <button
                                    onClick={() => handleLink("#admissions")}
                                    className="w-full py-3 rounded-xl font-bold text-[14px] tracking-wide focus:outline-none"
                                    style={{
                                        background: "linear-gradient(135deg, #d4af37 0%, #a8891e 100%)",
                                        color: "#0f172a",
                                        boxShadow: "0 4px 18px rgba(212,175,55,0.38)",
                                    }}
                                >
                                    Apply Now — 2026–27
                                </button>
                                <p className="text-center text-[11px]" style={{ color: "#8892A4" }}>
                                    Admissions open · info@jguni.in
                                </p>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
