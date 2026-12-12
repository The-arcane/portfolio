import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { Reveal, SectionHead } from "@/components/Reveal";
import { PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/content";

const ProjectLinks = ({ project, compact = false }) => {
  const hasAny =
    project.links.github?.enabled ||
    project.links.demo?.enabled ||
    project.links.secondaryDemo?.enabled;
  if (!hasAny) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${compact ? "" : "mt-5"}`}>
      {project.links.github?.enabled && (
        <a
          href={project.links.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 font-mono text-[10px] tracking-widest hover:border-acid hover:text-acid transition-colors"
        >
          <Github size={13} /> GITHUB
        </a>
      )}
      {project.links.demo?.enabled && (
        <a
          href={project.links.demo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-acid text-void px-3 py-2 font-mono text-[10px] font-bold tracking-widest hover:bg-bone transition-colors"
        >
          <ExternalLink size={13} /> {project.links.demo.label || "LIVE DEMO"}
        </a>
      )}
      {project.links.secondaryDemo?.enabled && (
        <a
          href={project.links.secondaryDemo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-acid/60 text-acid px-3 py-2 font-mono text-[10px] font-bold tracking-widest hover:bg-acid hover:text-void transition-colors"
        >
          <ExternalLink size={13} /> {project.links.secondaryDemo.label || "LIVE DEMO 2"}
        </a>
      )}
    </div>
  );
};

const Card = ({ project, index, rail = false }) => {
  const ref = useRef(null);
  const navigate = useNavigate();
  const onMove = (event) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    ref.current.style.setProperty("--mx", `${event.clientX - box.left}px`);
    ref.current.style.setProperty("--my", `${event.clientY - box.top}px`);
  };
  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onClick={(event) => {
        if (!event.target.closest("a")) navigate(`/projects/${project.slug}`);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          navigate(`/projects/${project.slug}`);
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`Open ${project.title} case study`}
      data-testid={`project-card-${index}`}
      data-hover
      className={`group relative shrink-0 overflow-hidden border border-white/10 bg-ink cursor-pointer ${
        rail ? "w-[82vw] sm:w-[58vw] lg:w-[43vw]" : "w-full"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(200,255,46,0.10), transparent 65%)",
        }}
      />
      <Link
        to={`/projects/${project.slug}`}
        className="block relative overflow-hidden border-b border-white/10 aspect-[16/9]"
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.status || "project preview"}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top grayscale-[0.55] group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-700 ease-out"
        />
        <span className="absolute top-3 left-3 z-10 font-mono text-[10px] bg-void/85 px-2 py-1 text-acid border border-white/10">
          {project.id}
        </span>
        {project.period && (
          <span className="absolute top-3 right-3 z-10 font-mono text-[9px] tracking-widest bg-void/85 px-2 py-1 text-bone/80 border border-white/10">
            {project.period}
          </span>
        )}
        <span className="absolute right-3 bottom-3 z-10 inline-flex items-center gap-1 bg-void/85 border border-white/15 px-2.5 py-1 font-mono text-[10px] text-bone">
          CASE STUDY <ArrowUpRight size={11} />
        </span>
      </Link>
      <div className="relative z-10 p-5 md:p-6">
        <Link
          to={`/projects/${project.slug}`}
          className="font-display font-bold text-base md:text-lg text-bone group-hover:text-acid transition-colors leading-snug"
        >
          {project.title}
        </Link>
        <p className="font-mono text-[11px] md:text-xs text-dim leading-relaxed mt-3 line-clamp-3">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[9px] md:text-[10px] tracking-widest border border-white/15 text-bone/60 px-2 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
};

const COUNT_LABEL = `${String(PROJECTS.length).padStart(2, "0")} PROJECTS`;

const Rail = () => {
  const targetRef = useRef(null);
  const trackRef = useRef(null);
  const [range, setRange] = useState(1200);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], [10, -range]);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setRange(Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 40));
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const railHeight = `${Math.max(380, PROJECTS.length * 52)}vh`;

  return (
    <div ref={targetRef} className="relative" style={{ height: railHeight }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="relative z-10 flex items-end justify-between px-10 mb-8">
          <div>
            <span className="font-mono text-xs text-acid">03</span>
            <h2 className="font-display font-extrabold text-4xl lg:text-5xl tracking-tight">
              SELECTED WORK
            </h2>
          </div>
          <span className="font-mono text-[10px] lg:text-xs text-dim tracking-[0.15em]">
            SCROLL TO DRIVE · {COUNT_LABEL}
          </span>
        </div>
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="relative z-10 flex gap-8 pl-10 pr-10 will-change-transform"
        >
          {PROJECTS.map((project, index) => (
            <Card key={project.id} project={project} index={index} rail />
          ))}
          <a
            href={PROFILE.socials[1].href}
            target="_blank"
            rel="noopener noreferrer"
            className="group shrink-0 w-[30vw] border border-white/10 hover:border-acid/60 bg-ink flex flex-col items-center justify-center gap-4 transition-colors"
          >
            <span className="font-display font-extrabold text-2xl text-stroke group-hover:text-acid text-center px-6 transition-colors">
              MORE ON GITHUB
            </span>
            <ArrowRight className="text-acid" size={28} />
          </a>
        </motion.div>
        <div className="absolute bottom-8 left-10 right-10 h-px bg-white/10">
          <motion.div style={{ scaleX: scrollYProgress }} className="h-full bg-acid origin-left" />
        </div>
      </div>
    </div>
  );
};

const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
};

const Projects = () => {
  const isDesktop = useIsDesktop();
  return (
    <section id="work" data-testid="projects-section" className="py-24 md:py-0">
      {isDesktop ? (
        <Rail />
      ) : (
        <div className="px-6">
          <SectionHead index="03" title="SELECTED WORK" hint={COUNT_LABEL} />
          <div className="flex flex-col gap-6">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.id} delay={0.04}>
                <Card project={project} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
