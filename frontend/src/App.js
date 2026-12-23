import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Manifesto from "@/components/Manifesto";
import BigStatement from "@/components/BigStatement";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Credentials from "@/components/Credentials";
import Contact from "@/components/Contact";
import ProjectDetail from "@/components/ProjectDetail";
import NotFound from "@/components/NotFound";
import Canonical from "@/components/Canonical";

function shouldSkipPreloader(hash) {
  if (typeof window === "undefined") return true;
  if (hash) return true;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return true;
  if (/bot|crawl|spider|lighthouse|pagespeed|slurp|mediapartners/i.test(navigator.userAgent)) {
    return true;
  }
  try {
    return sessionStorage.getItem("ra_preloader_seen") === "1";
  } catch {
    return false;
  }
}

function Home() {
  const { hash } = useLocation();
  const [loading, setLoading] = useState(() => !shouldSkipPreloader(hash));

  useEffect(() => {
    if (window.matchMedia?.("(hover: none), (pointer: coarse)")?.matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  useEffect(() => {
    if (!hash || loading) return;
    const id = requestAnimationFrame(() => {
      const target = document.querySelector(hash);
      if (target) {
        if (window.__lenis) window.__lenis.scrollTo(target, { offset: -20, immediate: true });
        else target.scrollIntoView({ behavior: "auto" });
      }
    });
    return () => cancelAnimationFrame(id);
  }, [hash, loading]);

  const handlePreloaderDone = () => {
    try {
      sessionStorage.setItem("ra_preloader_seen", "1");
    } catch {
      // ignore storage errors in restricted contexts
    }
    setLoading(false);
  };

  return (
    <div className="bg-void text-bone font-mono min-h-screen">
      <div className="noise" />
      <AnimatePresence>
        {loading && <Preloader onDone={handlePreloaderDone} />}
      </AnimatePresence>
      <Navbar ready={!loading} />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <Manifesto />
        <BigStatement />
        <Experience />
        <Projects />
        <Skills />
        <Credentials />
        <Contact />
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Canonical />
      <Cursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
