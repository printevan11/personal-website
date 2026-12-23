import { motion } from 'framer-motion';
import { Layout, Database, Wrench } from 'lucide-react';

export default function Skills() {
  const categories = [
    {
      title: 'Frontend Architecture',
      subtitle: 'Fast, accessible, and reactive user interfaces',
      icon: Layout,
      badge: 'Core Focus',
      skills: [
        { name: 'React', img: '/assets/react-1.png', tag: 'Primary' },
        { name: 'Tailwind CSS', img: '/assets/tailwind.png', tag: 'Styling' },
        { name: 'JavaScript', img: '/assets/javascript.jpg', tag: 'ES6+' },
        { name: 'Vue.js', img: '/assets/vue.png', tag: 'Framework' },
        { name: 'HTML5', img: '/assets/html.png', tag: 'Markup' },
        { name: 'CSS3', img: '/assets/css.jpg', tag: 'Design' },
        { name: 'jQuery', img: '/assets/jquery.png', tag: 'Legacy' },
        { name: 'Bootstrap', img: '/assets/boot.webp', tag: 'UI Kit' },
      ],
    },
    {
      title: 'Backend & Systems',
      subtitle: 'Scalable APIs, auth, and database schemas',
      icon: Database,
      badge: 'Production',
      skills: [
        { name: 'Node.js', img: '/assets/node.png', tag: 'Runtime' },
        { name: 'Express.js', img: '/assets/express.png', tag: 'API' },
        { name: 'PostgreSQL', img: '/assets/postres.jpg', tag: 'Relational DB' },
        { name: 'MongoDB', img: '/assets/mongo.png', tag: 'NoSQL DB' },
      ],
    },
    {
      title: 'Tools & Workflow',
      subtitle: 'Build pipelines, versioning, and design specs',
      icon: Wrench,
      badge: 'DevOps & UI',
      skills: [
        { name: 'Vite', img: '/assets/vite-2.png', tag: 'Bundler' },
        { name: 'Git', img: '/assets/git.png', tag: 'VCS' },
        { name: 'Figma', img: '/assets/figma.png', tag: 'UI/UX' },
        { name: 'Zeplin', img: '/assets/zeplin.png', tag: 'Handoff' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-14 border-b border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-8"
      >
        {/* Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 mono-label">
              <span className="text-[var(--fg)]">02</span>
              <span className="w-4 h-px bg-[var(--border-strong)]" />
              <span>Skills</span>
            </div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
              Technical stack & tooling
            </h2>
          </div>
          <p className="text-[11.5px] font-mono text-[var(--fg-muted)]">
            16 technologies · production ecosystem
          </p>
        </div>

        {/* Hairline Ledger Rows */}
        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="py-6 grid md:grid-cols-12 gap-5 items-start"
              >
                {/* Left Meta Column */}
                <div className="md:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-[var(--fg)]">
                    <Icon className="w-3.5 h-3.5 text-[var(--fg-muted)] shrink-0" />
                    <h3 className="text-[13px] font-medium tracking-[-0.01em]">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-[12px] text-[var(--fg-muted)] leading-relaxed">
                    {category.subtitle}
                  </p>
                  <div className="pt-1">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.06em] px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--fg-secondary)] bg-[var(--bg-subtle)]">
                      {category.badge}
                    </span>
                  </div>
                </div>

                {/* Right Compact Skill Chips */}
                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] transition-colors"
                    >
                      <div className="w-5 h-5 rounded-[4px] bg-white p-[2.5px] border border-black/10 flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={skill.img}
                          alt={skill.name}
                          className="w-full h-full object-contain icon-mono"
                        />
                      </div>
                      <span className="text-[12px] font-medium text-[var(--fg)]">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono text-[var(--fg-muted)] hidden sm:inline">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
