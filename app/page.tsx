import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Leadership from "@/components/Leadership";
import About from "@/components/About";
import Programs from "@/components/Programs";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* Fixed navigation */}
      <Navbar />

      {/* Hero — Deep Midnight Navy, Champagne Gold accents */}
      <Hero />

      {/* Campus image gallery — auto-scrolling marquee */}
      <Gallery />

      {/* Leadership profiles — zig-zag layout */}
      <Leadership />

      {/* Remaining sections */}
      <About />
      <Programs />
      <WhyUs />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
