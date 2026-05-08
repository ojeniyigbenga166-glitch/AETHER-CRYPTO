import { Grid3x3, Zap, ArrowRight } from 'lucide-react';

export default function NetworkPerformance() {
  return (
    <section className="bg-black px-6 py-24 md:px-12 lg:px-16">
      {/* ── HEADER ── */}
      <div className="mb-16 flex flex-col items-start justify-between gap-4 md:gap-8 md:flex-row md:items-end">
        {/* Left Side */}
        <div>
          <p className="mb-2 md:mb-4 text-xs font-bold uppercase tracking-widest text-cyan-400">
            NETWORK PERFORMANCE
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Scale Without Compromise
          </h2>
        </div>

        {/* Right Side - Link */}
        <a
          href="#"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 transition-all hover:gap-3"
        >
          EXPLORE DATA <ArrowRight size={16} />
        </a>
      </div>

      {/* ── GRID LAYOUT ── */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {/* CARD 1 - Left Column (tall on lg) */}
        <div className="flex flex-col rounded-2xl border border-white/5 bg-[#0a0a0a] p-6 md:p-8 lg:row-span-2">
          {/* Icon */}
          <Grid3x3 size={28} className="mb-6 text-cyan-400" />

          {/* Heading */}
          <h3 className="mb-4 text-lg md:text-xl font-bold text-white">
            Total Assets Secured
          </h3>

          {/* Description */}
          <p className="mb-6 md:mb-auto text-sm leading-relaxed text-gray-400">
            Global liquidity aggregated across multiple chains, secured by our proprietary quantum-resistant vault architecture.
          </p>

          {/* Large Amount Value */}
          <div className="mt-auto">
            <p className="text-4xl md:text-5xl font-bold text-white">$28.4B+</p>

            {/* Progress Bar */}
            <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-gray-700">
              <div className="w-3/5 rounded-full bg-cyan-400" />
            </div>
          </div>
        </div>

        {/* CARD 2 - Transaction Time (wide on lg) */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between rounded-2xl border border-white/5 bg-[#0a0a0a] p-6 md:p-8 lg:col-span-2">
          {/* Left Content */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase text-gray-400">
              Avg. Transaction Time
            </p>
            <p className="mb-3 text-3xl md:text-4xl font-bold text-white">420ms</p>
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              REAL-TIME FINALITY
            </p>
          </div>

          {/* Right Icon Box */}
          <div className="mt-6 md:mt-0 flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-[#0a0a0a] to-[#0a0a0a] shadow-lg shadow-cyan-400/10">
            <Zap size={40} className="text-cyan-400" />
          </div>
        </div>

        {/* CARD 3 - Active Wallets */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-[#0a0a0a] p-6 md:p-8">
          <p className="mb-4 text-xs font-semibold uppercase text-gray-400">
            Active Wallets
          </p>
          <p className="text-3xl md:text-4xl font-bold text-white">1.2M</p>
        </div>

        {/* CARD 4 - Uptime */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-cyan-400/20 bg-[#0a0a0a] p-6 md:p-8 shadow-lg shadow-cyan-400/5">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-cyan-400">
            Uptime
          </p>
          <p className="text-3xl md:text-4xl font-bold text-white">99.99%</p>
        </div>
      </div>
    </section>
  );
}
