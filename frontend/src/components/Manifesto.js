import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView } from "framer-motion";
import { Reveal, SectionHead } from "@/components/Reveal";
import { CHAPTERS, STATS, PROFILE } from "@/data/content";

const Counter = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const num = parseInt(value, 10);
  const suffix = value.replace(/[0-9]/g, "");
  const [display, setDisplay] = useState("00");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, num, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(String(Math.round(v)).padStart(2, "0")),
    });
    return () => controls.stop();
  }, [inView, num]);

  return <span ref={ref} className="tabular-nums">{display}{suffix}</span>;
};

const Manifesto = () => (
  <section id="about" data-testid="manifesto-section" className="relative px-6 md:px-10 py-16 md:py-24">
    <SectionHead index="01" title="THE MANIFESTO" hint="04 CHAPTERS — NO FLUFF" />

    <div className="space-y-8 md:space-y-10">
      {CHAPTERS.map((c, i) => (
        <div
          key={c.num}
          className="grid md:grid-cols-12 gap-4 md:gap-6 items-start border-t border-line/10 pt-8 md:pt-10 first:border-0 first:pt-0"
        >
          <Reveal className="md:col-span-3">
            <span
              className="font-display font-black text-5xl md:text-7xl text-bone/25 leading-none select-none"
              data-hover
            >
              {c.num}
            </span>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-7">
            <h3 className="font-display font-extrabold text-xl md:text-3xl tracking-tight text-bone mb-3">
              {c.title}
            </h3>
            <p className="font-mono text-xs md:text-sm text-dim leading-relaxed max-w-xl">{c.body}</p>
            {i === 0 && (
              <motion.figure
                data-hover
                whileHover={{ rotate: -1.5 }}
                className="mt-7 w-56 md:w-64 border border-line/15 p-2 bg-ink"
              >
                <img
                  src={PROFILE.avatar}
                  alt="Raunaq Adlakha — Software Developer and Founder of SparkEdge Innovations"
                  width="800"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-square object-cover transition-transform duration-700"
                />
                <figcaption className="font-mono text-[10px] text-dim pt-2 flex justify-between">
                  <span>SUBJECT: RAUNAQ.ADLAKHA</span>
                  <span className="text-acid">VERIFIED ✓</span>
                </figcaption>
              </motion.figure>
            )}
          </Reveal>

          <Reveal delay={0.14} className="hidden md:flex md:col-span-2 items-start justify-end">
            <span className="font-mono text-[10px] tracking-[0.25em] text-dim [writing-mode:vertical-rl]">
              CHAPTER {c.num} — RAUNAQ ADLAKHA
            </span>
          </Reveal>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-line/10 border border-line/10 mt-14 md:mt-20">
      {STATS.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="bg-void">
          <div className="p-6 sm:p-7 md:p-10 group hover:bg-ink transition-colors" data-hover>
            <span className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-bone group-hover:text-acid transition-colors">
              <Counter value={s.n} />
            </span>
            <p className="font-mono text-[10px] md:text-xs text-dim mt-3 tracking-[0.2em]">{s.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Manifesto;
