import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle, ExternalLink, Sparkles, Building2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'UI/UX Engineer & Full-Stack Web Developer',
      company: 'Nerve Technologies',
      period: 'Aug 2025 - Present',
      logo: '/assets/nerve-logo.png',
      badge: 'Current Role',
      status: 'active',
      tech: ['React', 'Node.js', 'Tailwind CSS', 'Figma', 'UI/UX Systems'],
      tasks: [
        'Designed and developed responsive web applications and user interfaces for high-value client projects, significantly boosting usability and user engagement metrics.',
        'Collaborated directly with cross-functional engineering teams to ship web solutions aligned with business goals, web accessibility (WCAG) standards, and brand identity.',
        'Conducted usability testing sessions and executed frontend optimizations that improved page load performance and converted key user flows.'
      ]
    },
    {
      role: 'IT Monitoring Team Specialist (Intern)',
      company: 'Knowles Training Institute — Singapore',
      period: 'March 2025 - July 2025',
      logo: '/assets/knowles.png',
      badge: 'Overseas Singapore',
      status: 'completed',
      tech: ['IT Infrastructure', 'Technical Operations', 'Domain Systems', 'Live Monitoring'],
      tasks: [
        'Served on the core IT Support Team overseeing live virtual training infrastructure, attendance validation, participant engagement monitoring, and real-time technical incident logging.',
        'Coordinated session scheduling with international training departments to streamline operational workflow and training delivery efficiency.',
        'Assisted in complex, large-scale domain migrations across multiple national-level enterprise accounts with zero downtime.'
      ]
    },
    {
      role: 'Creative Production Assistant',
      company: 'Deal Flow Media',
      period: 'April 2026 - May 2026',
      logo: null,
      badge: 'Digital Media',
      status: 'completed',
      tech: ['Video Production', 'Content Strategy', 'Social Media Asset Design'],
      tasks: [
        'Supported the Social Media Manager in digital media asset production, including high-impact video editing, visual graphics creation, and multi-platform content scheduling.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 font-sans"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold uppercase tracking-widest text-blue-500 dark:text-blue-400 font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Work <span className="text-gradient-primary">Experience</span>
          </h2>
          <p className="text-sm max-w-xl mx-auto opacity-75">
            A chronological timeline of my professional roles and engineering contributions.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-blue-500/20 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="relative group"
            >
              {/* Glowing Node Dot */}
              <div
                className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  exp.status === 'active'
                    ? 'bg-blue-600 border-blue-400 shadow-lg shadow-blue-500/50'
                    : 'bg-slate-900 border-blue-500/30'
                }`}
              >
                {exp.status === 'active' && (
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                )}
              </div>

              {/* Experience Glass Card */}
              <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-blue-500/20 space-y-6 font-sans">
                {/* Top Bar: Company, Logo, Date */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl glass-card border border-blue-500/20 p-2 flex items-center justify-center shrink-0 shadow-inner">
                      {exp.logo ? (
                        <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain" />
                      ) : (
                        <Building2 className="w-6 h-6 text-blue-500 dark:text-blue-400" />
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold tracking-tight">{exp.role}</h3>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5 mt-0.5 font-mono">
                        <span>{exp.company}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 font-mono">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl glass-card border border-blue-500/10 text-xs font-medium">
                      <Calendar size={12} className="text-blue-500 dark:text-blue-400" />
                      {exp.period}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-300">
                      {exp.badge}
                    </span>
                  </div>
                </div>

                <hr className="border-blue-500/10" />

                {/* Key Bullet Tasks */}
                <ul className="space-y-3">
                  {exp.tasks.map((task, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm opacity-90 leading-relaxed font-normal">
                      <CheckCircle className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Pills */}
                <div className="pt-2 flex flex-wrap gap-2 font-mono">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg glass-card border border-blue-500/10 text-[11px] font-medium opacity-80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}