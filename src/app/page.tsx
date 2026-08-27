import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Ambient background designs */}
      <div className="bg-space" />
      <div className="bg-grid" />
      <div className="ambient-light-1" />
      <div className="ambient-light-2" />

      {/* Sticky header navigation */}
      <Navbar />

      {/* Main content elements */}
      <main>
        <Hero />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footer copyright and socials */}
      <Footer />
    </>
  );
}
