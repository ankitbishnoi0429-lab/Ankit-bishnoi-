import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { EXPERIENCES, ACHIEVEMENTS, PERSONAL_INFO } from '../../constants';
import { Briefcase, Calendar, Trophy, Award, Music, Star } from 'lucide-react';

const Experience: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy': return Trophy;
      case 'Award': return Award;
      case 'Music': return Music;
      default: return Star;
    }
  };

  return (
    <section id="experience" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Experience Column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">
                Work <span className="gradient-text">Experience</span>
              </h2>
              <p className="text-xl text-slate-500 dark:text-slate-400">
                My professional journey and internship experiences.
              </p>
            </div>

            <div className="space-y-8 relative before:absolute before:left-8 before:top-0 before:w-0.5 before:h-full before:bg-slate-200 dark:before:bg-slate-800">
              {EXPERIENCES.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.2 }}
                  className="relative pl-20 group"
                >
                  <div className="absolute left-0 top-0 w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500 z-10">
                    <Briefcase size={28} />
                  </div>
                  <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-500">
                    <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                      <h3 className="text-2xl font-bold">{exp.role}</h3>
                      <span className="px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center gap-2">
                        <Calendar size={16} /> {exp.duration}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-slate-600 dark:text-slate-400 mb-6">
                      {exp.company}
                    </p>
                    <ul className="space-y-3">
                      {exp.description.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-slate-500 dark:text-slate-400">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">
                Achievements & <span className="gradient-text">Creativity</span>
              </h2>
              <p className="text-xl text-slate-500 dark:text-slate-400">
                Recognition and creative pursuits that define me.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {ACHIEVEMENTS.map((ach, i) => {
                const Icon = getIcon(ach.icon || '');
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: i * 0.2 }}
                    whileHover={{ y: -10 }}
                    className="p-8 rounded-3xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-500 group"
                  >
                    <div className="flex items-center gap-6">
                      <div className="p-5 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white group-hover:rotate-12 transition-transform duration-500">
                        <Icon size={32} />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold">{ach.title}</h3>
                        <p className="text-lg text-slate-500 dark:text-slate-400">
                          {ach.description}
                        </p>
                        {ach.title === "Machine Learning Bootcamp" && (
                          <a
                            href={PERSONAL_INFO.certificateImage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary font-bold hover:underline pt-2"
                          >
                            View Certificate <Star size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Creative Artist Highlight */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Music size={200} />
              </div>
              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl font-bold">Creative Artist</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                  Beyond coding, I'm a passionate writer and singer. I believe creativity fuels innovation in technology.
                </p>
                <div className="flex gap-4 pt-4">
                  <span className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm font-bold text-sm">
                    Writer
                  </span>
                  <span className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm font-bold text-sm">
                    Singer
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
