import { motion } from 'framer-motion';
import { Cpu, Layout, Database, Wrench, Sparkles, Terminal } from 'lucide-react';

export default function Skills() {
  const categories = [
    {
      title: 'Frontend Architecture',
      subtitle: 'Building fast, accessible, and reactive user interfaces',
      icon: Layout,
      color: 'from-blue-500 to-cyan-500',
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
      ]
    },
    {
      title: 'Backend & Systems',
      subtitle: 'Scalable APIs, authentication, and database schemas',
      icon: Database,
      color: 'from-blue-600 to-indigo-600',
      badge: 'Production',
      skills: [
        { name: 'Node.js', img: '/assets/node.png', tag: 'Runtime' },
        { name: 'Express.js', img: '/assets/express.png', tag: 'API' },
        { name: 'PostgreSQL', img: '/assets/postres.jpg', tag: 'Relational DB' },
        { name: 'MongoDB', img: '/assets/mongo.png', tag: 'NoSQL DB' },
      ]
    },
    {
      title: 'Tools & Workflow',
      subtitle: 'Modern build pipelines, versioning, and design specs',
      icon: Wrench,
      color: 'from-cyan-500 to-sky-500',
      badge: 'DevOps & UI',
      skills: [
        { name: 'Vite', img: '/assets/vite-2.png', tag: 'Bundler' },
        { name: 'Git', img: '/assets/git.png', tag: 'VCS' },
        { name: 'Figma', img: '/assets/figma.png', tag: 'UI/UX' },
        { name: 'Zeplin', img: '/assets/zeplin.png', tag: 'Handoff' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 relative">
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
            <Cpu className="w-3.5 h-3.5" />
            <span>Tech Stack Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills & <span className="text-gradient-primary">Technologies</span>
          </h2>
          <p className="text-sm max-w-xl mx-auto text-slate-600 dark:text-slate-400 font-medium">
            Tools, frameworks, and engineering competencies I utilize to ship high-grade web applications.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, catIdx) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="glass-card glass-card-hover rounded-3xl p-6 border border-blue-500/20 flex flex-col justify-between space-y-6 relative overflow-hidden group font-sans"
              >
                <div className="space-y-4">
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">{category.title}</h3>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400">{category.subtitle}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-blue-300 font-mono">
                      {category.badge}
                    </span>
                  </div>

                  <hr className="border-slate-200 dark:border-blue-500/10" />

                  {/* Skills Icons Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center gap-3 p-2.5 rounded-xl glass-card border border-blue-500/10 hover:border-blue-500/40 transition-all duration-300 group/skill"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 p-1.5 flex items-center justify-center shrink-0 border border-blue-500/20 group-hover/skill:border-blue-500/50 transition-colors">
                          <img
                            src={skill.img}
                            alt={skill.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover/skill:text-blue-600 dark:group-hover/skill:text-blue-400 transition-colors">
                            {skill.name}
                          </h4>
                          <span className="text-[9px] text-slate-600 dark:text-slate-400 block truncate font-mono font-medium">
                            {skill.tag}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400 font-semibold font-mono">
                  <Terminal className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Production Ready Ecosystem</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}