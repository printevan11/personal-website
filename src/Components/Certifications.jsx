import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, X, ShieldCheck, Eye } from 'lucide-react';

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  const certs = [
    {
      title: 'Knowles Training Institute Internship',
      issuer: 'Knowles Singapore',
      date: '2025',
      image: '/assets/cert1.jpg',
      badge: 'International',
      description: 'Overseas IT monitoring & virtual training operational support certification.'
    },
    {
      title: 'UI Interface Design - TESDA',
      issuer: 'TESDA Government',
      date: '2025',
      image: '/assets/cert2.jpg',
      badge: 'UI/UX Design',
      description: 'National certification in User Interface & Experience principles.'
    },
    {
      title: 'Introduction to Java',
      issuer: 'SoloLearn Academy',
      date: '2024',
      image: '/assets/cert3.jpg',
      badge: 'Programming',
      description: 'Core Object-Oriented Programming and Java algorithms.'
    },
    {
      title: 'Introduction to HTML & Web',
      issuer: 'SoloLearn Academy',
      date: '2024',
      image: '/assets/cert4.jpg',
      badge: 'Frontend',
      description: 'Semantic HTML5 structure and web standards.'
    }
  ];

  return (
    <section id="certifications" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 font-sans"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400 font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Verified <span className="text-gradient-primary">Certifications</span>
          </h2>
          <p className="text-sm max-w-xl mx-auto text-slate-600 dark:text-slate-400 font-medium">
            Industry accreditations and formal training certifications earned across my career.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActiveCert(cert)}
              className="group glass-card glass-card-hover rounded-2xl border border-blue-500/20 overflow-hidden flex flex-col justify-between cursor-pointer font-sans"
            >
              <div>
                {/* Certificate Image Preview Window */}
                <div className="aspect-[4/3] overflow-hidden relative border-b border-blue-500/20 bg-slate-950">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 text-white text-xs font-semibold border border-white/20 flex items-center gap-1.5 shadow-lg font-mono">
                      <Eye size={14} className="text-blue-400" /> Inspect Credential
                    </span>
                  </div>
                  
                  {/* Category Pill Overlay - Fixed Dark Backdrop Glass container */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/85 border border-white/20 backdrop-blur-md text-[10px] font-bold text-white shadow-lg font-mono">
                    {cert.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-semibold font-mono">
                    <ShieldCheck size={14} />
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 font-normal">
                    {cert.description}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-slate-200 dark:border-blue-500/10 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 font-semibold font-mono">
                <span>Issued {cert.date}</span>
                <span className="text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
                  View →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center font-sans"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full glass-card rounded-3xl p-6 border border-blue-500/30 shadow-2xl space-y-4 relative"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{activeCert.title}</h3>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold font-mono">{activeCert.issuer} • {activeCert.date}</p>
                </div>
                <button
                  onClick={() => setActiveCert(null)}
                  className="p-2 rounded-xl bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-blue-500/20 text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden border border-blue-500/20 max-h-[70vh] bg-black">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setActiveCert(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors font-mono"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}