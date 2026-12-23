import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Github, Mail } from "lucide-react";
import { PROJECTS, getProject } from "@/data/projects";
import { PROFILE } from "@/data/content";
import NotFound from "@/components/NotFound";
import ThemeToggle from "@/components/ThemeToggle";

const Action = ({ enabled, href, icon, children, variant = "outline" }) => {
  if (!enabled || !href) return null;
  const styles =
    variant === "primary"
      ? "bg-acid text-void hover:bg-bone"
      : variant === "accent"
        ? "border border-acid/60 text-acid hover:bg-acid hover:text-void"
        : "border border-line/25 text-bone hover:border-acid hover:text-acid";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold tracking-widest transition-colors ${styles}`}
    >
      {icon}
      {children}
    </a>
  );
};

const MetaItem = ({ label, value }) => (
  <div className="bg-ink p-4 md:p-5">
    <span className="block font-mono text-[10px] tracking-[0.25em] text-acid">{label}</span>
    <p className="font-mono text-xs md:text-sm text-bone mt-2 leading-snug">{value}</p>
  </div>
);

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!project) return <NotFound />;

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <main className="min-h-screen bg-void text-bone px-5 sm:px-6 md:px-10 py-7 md:py-10">
      <div className="max-w-7xl mx-auto">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line/10 pb-5">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-dim hover:text-acid transition-colors"
          >
            <ArrowLeft size={15} /> BACK TO WORK
          </Link>
          <div className="flex items-center gap-3 font-mono text-[10px] md:text-xs tracking-[0.2em]">
            {project.status && (
              <span className="border border-acid/40 text-acid px-2.5 py-1">{project.status}</span>
            )}
            {project.period && <span className="text-dim hidden sm:inline">{project.period}</span>}
            <ThemeToggle />
          </div>
        </div>

        {/* Hero */}
        <section className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-14 mt-10 md:mt-14 items-start">
          <div className="overflow-hidden border border-line/10 bg-ink">
            <img
              src={project.image}
              alt={`${project.title} — ${project.status || "project showcase"}`}
              decoding="async"
              className="w-full aspect-[16/10] object-cover object-top"
            />
          </div>
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-acid">
              {project.id} · CASE STUDY
            </span>
            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.02] tracking-tight mt-4">
              {project.title}
            </h1>
            <div className="font-mono text-xs md:text-sm text-bone/75 leading-relaxed mt-6 space-y-4">
              {project.description.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-7">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] tracking-widest border border-line/15 px-2.5 py-1.5 text-bone/75 bg-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <Action
                enabled={project.links.github?.enabled}
                href={project.links.github?.url}
                icon={<Github size={15} />}
              >
                GITHUB
              </Action>
              <Action
                enabled={project.links.demo?.enabled}
                href={project.links.demo?.url}
                icon={<ExternalLink size={15} />}
                variant="primary"
              >
                {project.links.demo?.label || "LIVE DEMO"}
              </Action>
              <Action
                enabled={project.links.secondaryDemo?.enabled}
                href={project.links.secondaryDemo?.url}
                icon={<ExternalLink size={15} />}
                variant="accent"
              >
                {project.links.secondaryDemo?.label || "LIVE DEMO 2"}
              </Action>
            </div>
          </div>
        </section>

        {/* Meta / Impact Strip */}
        <section
          aria-label="Project overview"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line/10 border border-line/10 mt-10 md:mt-14"
        >
          <MetaItem label="ROLE" value={project.role || "Full-Stack Engineer"} />
          <MetaItem label="TIMELINE" value={project.period || "2026"} />
          <MetaItem label="IMPACT / SCALE" value={project.impact || "Production System"} />
          <MetaItem label="STATUS" value={project.status || "Shipped"} />
        </section>

        {/* 01 — Problem & Context */}
        {project.problem && (
          <section className="grid md:grid-cols-[0.3fr_0.7fr] gap-6 md:gap-12 border-t border-line/10 mt-12 md:mt-16 pt-8 md:pt-10">
            <div>
              <span className="font-mono text-xs tracking-[0.25em] text-acid">
                01 · THE CHALLENGE
              </span>
              <h2 className="font-display font-bold text-xl md:text-2xl text-bone mt-2">
                Problem &amp; Context
              </h2>
            </div>
            <p className="font-mono text-xs md:text-sm text-bone/75 leading-relaxed max-w-3xl">
              {project.problem}
            </p>
          </section>
        )}

        {/* 02 — System Architecture */}
        {project.architecture?.length > 0 && (
          <section className="grid md:grid-cols-[0.3fr_0.7fr] gap-6 md:gap-12 border-t border-line/10 mt-12 md:mt-16 pt-8 md:pt-10">
            <div>
              <span className="font-mono text-xs tracking-[0.25em] text-acid">
                02 · ARCHITECTURE
              </span>
              <h2 className="font-display font-bold text-xl md:text-2xl text-bone mt-2">
                How It’s Built
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.architecture.map((item, idx) => (
                <div
                  key={item.layer}
                  className="border border-line/10 bg-ink p-5 md:p-6 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-sm md:text-base text-bone">
                      {item.layer}
                    </h3>
                    <span className="font-mono text-[10px] text-acid">
                      L.{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-dim leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 03 — What Shipped */}
        <section className="grid md:grid-cols-[0.3fr_0.7fr] gap-6 md:gap-12 border-t border-line/10 mt-12 md:mt-16 pt-8 md:pt-10">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-acid">
              03 · DELIVERABLES
            </span>
            <h2 className="font-display font-bold text-xl md:text-2xl text-bone mt-2">
              What Shipped
            </h2>
          </div>
          <ul className="space-y-4">
            {project.highlights.map((highlight, index) => (
              <li
                key={highlight}
                className="flex gap-4 font-mono text-xs md:text-sm text-bone/80 leading-relaxed border-b border-line/10 pb-4 last:border-0 last:pb-0"
              >
                <span className="text-acid shrink-0 font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 04 — Engineering Decisions */}
        {project.decisions?.length > 0 && (
          <section className="grid md:grid-cols-[0.3fr_0.7fr] gap-6 md:gap-12 border-t border-line/10 mt-12 md:mt-16 pt-8 md:pt-10">
            <div>
              <span className="font-mono text-xs tracking-[0.25em] text-acid">
                04 · KEY DECISIONS
              </span>
              <h2 className="font-display font-bold text-xl md:text-2xl text-bone mt-2">
                Engineering Guardrails
              </h2>
            </div>
            <div className="space-y-4">
              {project.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="border-l-2 border-acid bg-ink/80 px-5 py-4"
                >
                  <h3 className="font-display font-bold text-sm md:text-base text-bone">
                    {decision.title}
                  </h3>
                  <p className="font-mono text-xs text-bone/70 leading-relaxed mt-2">
                    {decision.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 05 — Outcome */}
        {project.outcome && (
          <section className="grid md:grid-cols-[0.3fr_0.7fr] gap-6 md:gap-12 border-t border-line/10 mt-12 md:mt-16 pt-8 md:pt-10">
            <div>
              <span className="font-mono text-xs tracking-[0.25em] text-acid">
                05 · OUTCOME
              </span>
              <h2 className="font-display font-bold text-xl md:text-2xl text-bone mt-2">
                Real-World Impact
              </h2>
            </div>
            <div className="border border-acid/25 bg-ink p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="font-mono text-xs md:text-sm text-bone/85 leading-relaxed max-w-xl">
                {project.outcome}
              </p>
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Inquiry about ${project.title}`)}`}
                className="shrink-0 inline-flex items-center gap-2 bg-acid text-void px-5 py-3 font-mono text-xs font-bold tracking-widest hover:bg-bone transition-colors"
              >
                <Mail size={14} /> DISCUSS SIMILAR BUILD
              </a>
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Project navigation"
          className="grid sm:grid-cols-2 gap-4 border-t border-line/10 mt-14 pt-8"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group border border-line/10 hover:border-acid/60 bg-ink p-5 transition-colors"
          >
            <span className="font-mono text-[10px] tracking-[0.25em] text-dim flex items-center gap-2">
              <ArrowLeft size={12} /> PREVIOUS · {prevProject.id}
            </span>
            <p className="font-display font-bold text-base md:text-lg text-bone group-hover:text-acid mt-2 transition-colors">
              {prevProject.title}
            </p>
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group border border-line/10 hover:border-acid/60 bg-ink p-5 sm:text-right transition-colors"
          >
            <span className="font-mono text-[10px] tracking-[0.25em] text-dim inline-flex items-center gap-2 sm:justify-end">
              NEXT · {nextProject.id} <ArrowRight size={12} />
            </span>
            <p className="font-display font-bold text-base md:text-lg text-bone group-hover:text-acid mt-2 transition-colors">
              {nextProject.title}
            </p>
          </Link>
        </nav>
      </div>
    </main>
  );
};

export default ProjectDetail;
