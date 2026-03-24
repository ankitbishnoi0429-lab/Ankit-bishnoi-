import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { SKILLS } from '../../constants';
import { Code2, PenTool, Cpu } from 'lucide-react';

const Skills: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const categories = [
    { name: 'Programming', icon: Code2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { name: 'Tools', icon: PenTool, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'AI Tools', icon: Cpu, color: 'text-amber-500', bg: 'bg-amber-500/10' }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit of technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-3xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 rounded-2xl ${category.bg} ${category.color} group-hover:scale-110 transition-transform duration-500`}>
                  <category.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold">{category.name}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {SKILLS.filter(skill => skill.category === category.name).map((skill, j) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: i * 0.2 + j * 0.1 }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}
                    className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-medium text-sm border border-slate-100 dark:border-slate-700 transition-all cursor-default"
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
