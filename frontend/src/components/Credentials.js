import { BadgeCheck, Trophy } from "lucide-react";
import { Reveal, SectionHead } from "@/components/Reveal";
import { ACHIEVEMENTS, CERTS } from "@/data/content";

const Credentials = () => (
  <section id="proof" data-testid="credentials-section" className="px-6 md:px-10 py-16 md:py-24">
    <SectionHead index="05" title="PROOF OF WORK" hint="RECEIPTS, NOT CLAIMS" />

    <div className="grid md:grid-cols-2 gap-12 md:gap-16">
      <div>
        <Reveal>
          <span className="font-mono text-[11px] font-semibold tracking-[0.25em] text-acid flex items-center gap-2 mb-6">
            <Trophy size={13} /> HACKATHON ACHIEVEMENTS
          </span>
        </Reveal>
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div data-testid={`achievement-${i}`} data-hover className="group flex gap-4 border-t border-line/15 last:border-b py-4 hover:pl-3 transition-all duration-400">
              <span className="font-mono text-xs font-bold text-acid pt-0.5">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-mono text-xs md:text-sm text-bone/90 leading-relaxed group-hover:text-bone transition-colors">{a}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div>
        <Reveal>
          <span className="font-mono text-[11px] font-semibold tracking-[0.25em] text-acid flex items-center gap-2 mb-6">
            <BadgeCheck size={13} /> GOOGLE CLOUD SKILL BADGES (5) · APR — MAY 2025
          </span>
        </Reveal>
        <div className="border border-line/15 bg-ink p-6 md:p-8">
          {CERTS.map((c, i) => (
            <Reveal key={c} delay={i * 0.05}>
              <div data-testid={`cert-${i}`} data-hover className="group flex items-start justify-between gap-4 border-t border-line/15 first:border-0 py-3.5">
                <p className="font-mono text-xs md:text-sm text-bone/90 leading-relaxed group-hover:text-acid transition-colors">{c}</p>
                <span className="font-mono text-[10px] font-semibold text-bone/75 shrink-0 border border-line/25 px-2 py-0.5">GCP</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="font-mono text-[11px] text-dim mt-5 leading-relaxed">
            // plus production experience with Gemini, OpenAI, Anthropic, Vertex AI &amp; LLM agents
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Credentials;
