import { motion } from 'framer-motion';
import { MessageSquareQuote, Star, User, Building, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Evan delivered our e-commerce platform ahead of schedule with pixel-perfect CSS execution. His attention to frontend detail and smooth micro-animations made our web app look like a multi-million dollar SaaS product.",
      author: 'E-Commerce Client',
      role: 'Founder & CEO',
      company: 'Modimal Apparel',
      rating: 5
    },
    {
      quote: "Outstanding full-stack capabilities. Evan took complex UI/UX designs from Figma and turned them into fully responsive, production-ready React components with zero performance bottlenecks.",
      author: 'Technical Team Lead',
      role: 'Engineering Director',
      company: 'Nerve Technologies',
      rating: 5
    },
    {
      quote: "Exceptional work ethic during his IT Monitoring tenure in Singapore. Evan handled critical virtual session operations and technical reporting with precision and dependability.",
      author: 'Operations Manager',
      role: 'Training Dept Head',
      company: 'Knowles Institute SG',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-widest text-indigo-400">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Client & Teammate <span className="text-gradient-primary">Testimonials</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Feedback and reviews from managers, clients, and technical collaborators.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between space-y-6 relative overflow-hidden group"
            >
              {/* Top Quote Icon & Stars */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-indigo-500/20 group-hover:text-indigo-400/40 transition-colors" />
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic font-normal">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-sm shrink-0">
                  {test.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-tight">{test.author}</h4>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {test.role} • <span className="text-indigo-300">{test.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}