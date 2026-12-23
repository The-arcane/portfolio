import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const NotFound = () => (
  <main className="min-h-screen bg-void text-bone px-5 sm:px-6 md:px-10 py-10 flex flex-col justify-between">
    <div className="flex items-center justify-between border-b border-line/10 pb-5">
      <Link
        to="/"
        className="font-display font-extrabold text-lg tracking-tight text-bone"
      >
        R<span className="text-acid">//</span>A
      </Link>
      <div className="flex items-center gap-4">
        <span className="font-mono text-[10px] md:text-xs tracking-[0.25em] text-acid">
          ERROR 404
        </span>
        <ThemeToggle />
      </div>
    </div>

    <section className="max-w-3xl py-20">
      <span className="font-mono text-xs tracking-[0.25em] text-acid">
        {"// ROUTE NOT FOUND"}
      </span>
      <h1 className="font-display font-black text-5xl sm:text-7xl tracking-tight leading-[0.95] mt-5">
        404<span className="text-acid">.</span>
      </h1>
      <p className="font-mono text-xs md:text-sm text-dim leading-relaxed mt-6 max-w-lg">
        The page you requested does not exist or has moved. Head back to the portfolio homepage or browse shipped projects directly.
      </p>
      <div className="flex flex-wrap gap-4 mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-acid text-void font-mono text-xs font-bold tracking-widest px-6 py-3 hover:bg-bone transition-colors"
        >
          <ArrowLeft size={14} /> BACK TO HOME
        </Link>
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 border border-line/25 text-bone font-mono text-xs tracking-widest px-6 py-3 hover:border-acid hover:text-acid transition-colors"
        >
          VIEW PROJECTS <ArrowUpRight size={14} />
        </Link>
      </div>
    </section>

    <footer className="border-t border-line/10 pt-5 font-mono text-[10px] text-dim flex justify-between">
      <span>RAUNAQ ADLAKHA — PORTFOLIO</span>
      <span>WWW.RAUNAQADLAKHA.COM</span>
    </footer>
  </main>
);

export default NotFound;
