import { motion } from 'framer-motion';

const gadgets = [
  {
    index: '01',
    type: 'Laptop',
    name: 'MacBook Air 2017',
    role: 'Primary dev machine',
    img: '/assets/macbook-air-2017.png',
    imgClass: 'max-h-[112px] sm:max-h-[118px]',
  },
  {
    index: '02',
    type: 'Phone',
    name: 'iPhone 11',
    role: 'Mobile testing & daily carry',
    img: '/assets/iphone-11.png',
    imgClass: 'max-h-[118px] sm:max-h-[126px]',
  },
  {
    index: '03',
    type: 'Audio',
    name: 'AirPods (3rd Gen)',
    role: 'Deep focus & calls',
    img: '/assets/airpods-3.png',
    imgClass: 'max-h-[96px] sm:max-h-[104px]',
  },
];

export default function Gear() {
  return (
    <section id="gear" className="py-12 border-b border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        {/* Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 mono-label">
              <span className="text-[var(--fg)]">07</span>
              <span className="w-4 h-px bg-[var(--border-strong)]" />
              <span>Uses & Gear</span>
            </div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
              Daily hardware
            </h2>
          </div>
          <p className="text-[11.5px] font-mono text-[var(--fg-muted)]">
            Minimal setup · 3 essentials
          </p>
        </div>

        {/* Single Horizontal Shelf */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border)] rounded-lg bg-[var(--bg-subtle)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] overflow-hidden">
          {gadgets.map((item) => (
            <div
              key={item.name}
              className="group px-5 py-5 flex flex-col justify-between gap-4 hover:bg-[var(--bg-elevated)] transition-colors"
            >
              {/* Top Mono Index */}
              <div className="flex items-center justify-between text-[10px] font-mono text-[var(--fg-muted)]">
                <span className="tabular-nums">{item.index}</span>
                <span className="uppercase tracking-[0.07em]">{item.type}</span>
              </div>

              {/* Clean Transparent Cutout Stage */}
              <div className="h-[132px] sm:h-[140px] flex items-center justify-center relative">
                <img
                  src={item.img}
                  alt={item.name}
                  className={`w-auto object-contain select-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.04] drop-shadow-[0_10px_18px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_12px_20px_rgba(0,0,0,0.55)] ${item.imgClass}`}
                />
              </div>

              {/* Minimal Bottom Caption */}
              <div className="pt-3 border-t border-[var(--border)] space-y-0.5 text-center sm:text-left">
                <h3 className="text-[13px] font-medium tracking-[-0.01em] text-[var(--fg)]">
                  {item.name}
                </h3>
                <p className="text-[11px] font-mono text-[var(--fg-muted)]">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

