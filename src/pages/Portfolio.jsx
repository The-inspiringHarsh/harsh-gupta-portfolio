import React, { useState, useEffect } from "react";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Projects from "@/components/portfolio/Projects";
import Research from "@/components/portfolio/Research";
import Skills from "@/components/portfolio/Skills";
import Experience from "@/components/portfolio/Experience";
import Education from "@/components/portfolio/Education";
import Community from "@/components/portfolio/Community";
import Approach from "@/components/portfolio/Approach";
import Services from "@/components/portfolio/Services";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import BackToTop from "@/components/portfolio/BackToTop";
import MobileTabBar from "@/components/portfolio/MobileTabBar";

export default function Portfolio() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      // 1. Honor explicit user preference first
      const stored = localStorage.getItem("portfolio-theme");
      if (stored) return stored;
      // 2. Otherwise respect the system / native dark-mode preference on first load
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      }
      return "light";
    }
    return "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === "dark" ? "light" : "dark"));

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div
        style={{ background: theme === "dark" ? "#000319" : "#F8FAFC", minHeight: "100vh" }}
        className="overscroll-y-contain"
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg">
          Skip to main content
        </a>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main id="main-content">
          <Hero theme={theme} />
          <About theme={theme} />
          <Projects theme={theme} />
          <Research theme={theme} />
          <Skills theme={theme} />
          <Experience theme={theme} />
          <Education theme={theme} />
          <Community theme={theme} />
          <Approach theme={theme} />
          <Services theme={theme} />
          <Contact theme={theme} />
        </main>
        <Footer theme={theme} />
        <MobileTabBar theme={theme} />
        <BackToTop theme={theme} />
      </div>
    </div>
  );
}