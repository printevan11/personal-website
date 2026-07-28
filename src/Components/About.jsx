import { motion } from 'framer-motion';
import { User, GraduationCap, Briefcase, Globe, CheckCircle2, Award, Sparkles } from 'lucide-react';

export default function About() {
  const highlights = [
    { title: 'B.S. Information Technology', subtitle: 'CSTC Sariaya, Quezon' },
    { title: 'Full-Stack Web Developer', subtitle: 'React, Node, Express, SQL/Mongo' },
    { title: 'UI/UX Engineer', subtitle: 'Figma to Pixel-Perfect Code' },
    { title: 'IT Support & Systems', subtitle: 'Overseas Singapore Internship' },
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 font-sans"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400 font-mono">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Background & <span className="text-gradient-primary">Engineering Philosophy</span>
          </h2>
          <p className="text-sm max-w-xl mx-auto text-slate-600 dark:text-slate-400 font-medium">
            Combining aesthetic precision with full-stack technical expertise.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Bento Box 1: Image & Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 glass-card glass-card-hover rounded-3xl p-6 border border-blue-500/20 flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="w-full aspect-[4/4] rounded-2xl overflow-hidden relative mb-6 border border-blue-500/20 shadow-md">
              <img
                src="/assets/profile-1.jpg"
                alt="Evan Roi Tabar"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              {/* Dark Glass Overlay Badge on Image */}
              <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-slate-950/85 border border-white/20 backdrop-blur-md flex items-center justify-between text-xs font-mono text-white shadow-lg">
                <span className="font-semibold text-white">Lucena City, Philippines</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active
                </span>
              </div>
            </div>

            <div className="space-y-2 font-sans">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Me</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Evan Roi Tabar</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                Dedicated to developing sleek, intuitive digital products from initial visual design to robust production code.
              </p>
            </div>
          </motion.div>

          {/* Bento Box 2: Detailed Bio & Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 glass-card glass-card-hover rounded-3xl p-8 border border-blue-500/20 flex flex-col justify-between space-y-6 font-sans"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Curious about my journey?</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Here's a breakdown of my background</p>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                <p>
                  I'm a <strong className="text-blue-600 dark:text-blue-400 font-bold">UI/UX Engineer and Web Developer</strong> with professional experience crafting responsive, user-centered web applications. I graduated with a <strong className="text-blue-600 dark:text-blue-400 font-bold">Bachelor of Science in Information Technology</strong> from CSTC Sariaya, Quezon.
                </p>
                <p>
                  A major milestone in my early career was completing an international internship in <strong className="text-blue-600 dark:text-blue-400 font-bold">Singapore as part of an IT Monitoring Team</strong> at Knowles Training Institute, where I handled large-scale account infrastructure and virtual session delivery.
                </p>
                <p>
                  I thrive on turning abstract concepts into high-converting digital products by pairing bulletproof frontend state management with clean aesthetic design.
                </p>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-blue-500/10 font-sans">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl glass-card border border-blue-500/10">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-between text-xs font-medium font-sans text-slate-800 dark:text-blue-200">
              <span>Ready for new projects & collaborations</span>
              <a href="#contact" className="text-blue-600 dark:text-blue-400 hover:underline font-bold font-mono">
                Let's talk →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}