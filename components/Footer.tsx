"use client";

import { motion } from "framer-motion";
import {
    GraduationCap,
    MapPin,
    Phone,
    Mail,
    ArrowRight,
    ExternalLink,
} from "lucide-react";

// Custom SVG social icons (brand icons removed from lucide-react v1+)
const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
);

const YoutubeIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
);

const FacebookIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const quickLinks = [
    { label: "About JG University", href: "#about" },
    { label: "Programs & Courses", href: "#programs" },
    { label: "Admissions 2026–27", href: "#admissions" },
    { label: "Research & Innovation", href: "#" },
    { label: "Campus Life", href: "#campus" },
    { label: "News & Events", href: "#" },
];

const programLinks = [
    { label: "MBA — Business Administration", href: "#" },
    { label: "BBA — Business Administration", href: "#" },
    { label: "BCA — Computer Applications", href: "#" },
    { label: "MCA — Computer Applications", href: "#" },
    { label: "B.Tech — CS / AI / Data Science", href: "#" },
    { label: "LL.B. — Bachelor of Law", href: "#" },
];

const socialLinks = [
    { icon: <LinkedInIcon />, label: "LinkedIn", href: "#", color: "#0A66C2" },
    { icon: <InstagramIcon />, label: "Instagram", href: "#", color: "#E1306C" },
    { icon: <YoutubeIcon />, label: "YouTube", href: "#", color: "#FF0000" },
    { icon: <FacebookIcon />, label: "Facebook", href: "#", color: "#1877F2" },
];

export default function Footer() {
    const handleNavClick = (href: string) => {
        if (href === "#") return;
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <footer id="contact" style={{ background: "#060E1A" }}>
            {/* Gold top border */}
            <div
                className="h-0.5 w-full"
                style={{ background: "linear-gradient(90deg, transparent, #F5A623, transparent)" }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
                {/* Main footer grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* Column 1: Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Logo */}
                        <div className="flex items-center gap-2 mb-4">
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center"
                                style={{ background: "linear-gradient(135deg, #F5A623, #D4891A)" }}
                            >
                                <GraduationCap className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-white font-extrabold text-lg leading-none">JG University</p>
                                <p className="text-xs font-medium" style={{ color: "#F5A623" }}>
                                    Est. 1965
                                </p>
                            </div>
                        </div>

                        <p className="text-sm leading-relaxed mb-6" style={{ color: "#94A3B8" }}>
                            A UGC-approved, tech-driven university in Ahmedabad, Gujarat. Shaping future leaders
                            through knowledge, innovation, and excellence since 1965.
                        </p>

                        {/* Social icons */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
                                    style={{
                                        background: "rgba(255,255,255,0.06)",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                    }}
                                    onMouseEnter={(e) => {
                                        (e.currentTarget as HTMLElement).style.background = `${social.color}20`;
                                        (e.currentTarget as HTMLElement).style.borderColor = `${social.color}40`;
                                    }}
                                    onMouseLeave={(e) => {
                                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                                    }}
                                >
                                    <span className="text-[#94A3B8]">{social.icon}</span>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Column 2: Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <h4
                            className="text-sm font-bold tracking-widest uppercase mb-5"
                            style={{ color: "#F5A623" }}
                        >
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <button
                                        onClick={() => handleNavClick(link.href)}
                                        className="flex items-center gap-2 text-sm transition-all duration-200 group"
                                        style={{ color: "#94A3B8" }}
                                        onMouseEnter={(e) => {
                                            (e.currentTarget as HTMLElement).style.color = "#F5A623";
                                        }}
                                        onMouseLeave={(e) => {
                                            (e.currentTarget as HTMLElement).style.color = "#94A3B8";
                                        }}
                                    >
                                        <ArrowRight
                                            className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-1 group-hover:translate-x-0"
                                            style={{ color: "#F5A623" }}
                                        />
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Column 3: Programs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h4
                            className="text-sm font-bold tracking-widest uppercase mb-5"
                            style={{ color: "#F5A623" }}
                        >
                            Programs
                        </h4>
                        <ul className="space-y-3">
                            {programLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="flex items-center gap-2 text-sm transition-all duration-200 group"
                                        style={{ color: "#94A3B8" }}
                                        onMouseEnter={(e) => {
                                            (e.currentTarget as HTMLElement).style.color = "#F5A623";
                                        }}
                                        onMouseLeave={(e) => {
                                            (e.currentTarget as HTMLElement).style.color = "#94A3B8";
                                        }}
                                    >
                                        <ArrowRight
                                            className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-1 group-hover:translate-x-0"
                                            style={{ color: "#F5A623" }}
                                        />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Column 4: Contact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <h4
                            className="text-sm font-bold tracking-widest uppercase mb-5"
                            style={{ color: "#F5A623" }}
                        >
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div
                                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                                    style={{ background: "rgba(245,166,35,0.1)" }}
                                >
                                    <MapPin className="w-4 h-4" style={{ color: "#F5A623" }} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold mb-0.5" style={{ color: "#F5A623" }}>
                                        Address
                                    </p>
                                    <p className="text-sm leading-relaxed" style={{ color: "#94A3B8" }}>
                                        JG University Campus,
                                        <br />
                                        Ahmedabad, Gujarat 380060
                                        <br />
                                        India
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <div
                                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{ background: "rgba(245,166,35,0.1)" }}
                                >
                                    <Phone className="w-4 h-4" style={{ color: "#F5A623" }} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold mb-0.5" style={{ color: "#F5A623" }}>
                                        Phone
                                    </p>
                                    <a
                                        href="tel:+917926302000"
                                        className="text-sm transition-colors duration-200 hover:text-white"
                                        style={{ color: "#94A3B8" }}
                                    >
                                        +91 79 2630 2000
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <div
                                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{ background: "rgba(245,166,35,0.1)" }}
                                >
                                    <Mail className="w-4 h-4" style={{ color: "#F5A623" }} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold mb-0.5" style={{ color: "#F5A623" }}>
                                        Email
                                    </p>
                                    <a
                                        href="mailto:info@jguni.in"
                                        className="text-sm transition-colors duration-200 hover:text-white"
                                        style={{ color: "#94A3B8" }}
                                    >
                                        info@jguni.in
                                    </a>
                                </div>
                            </li>
                        </ul>

                        {/* Map link */}
                        <a
                            href="https://maps.google.com/?q=Ahmedabad+Gujarat"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-5 text-xs font-semibold px-3 py-2 rounded-lg transition-all duration-300 hover:opacity-80"
                            style={{
                                background: "rgba(245,166,35,0.1)",
                                color: "#F5A623",
                                border: "1px solid rgba(245,166,35,0.2)",
                            }}
                        >
                            <ExternalLink className="w-3 h-3" />
                            View on Google Maps
                        </a>
                    </motion.div>
                </div>

                {/* Divider */}
                <div
                    className="h-px w-full mb-6"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                />

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-center sm:text-left" style={{ color: "#64748B" }}>
                        Copyright ©2026 JG University All Rights Reserved By Manan
                    </p>
                    <div className="flex items-center gap-4">
                        {["Privacy Policy", "Terms of Use", "Sitemap"].map((item, i) => (
                            <span key={item} className="flex items-center gap-4">
                                <a
                                    href="#"
                                    className="text-xs transition-colors duration-200 hover:text-white"
                                    style={{ color: "#64748B" }}
                                >
                                    {item}
                                </a>
                                {i < 2 && (
                                    <span className="w-px h-3" style={{ background: "rgba(255,255,255,0.1)" }} />
                                )}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
