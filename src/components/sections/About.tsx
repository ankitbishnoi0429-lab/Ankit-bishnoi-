import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { PERSONAL_INFO } from '../../constants';
import { User, MapPin, Calendar, Briefcase, GraduationCap, Heart } from 'lucide-react';

const About: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const infoItems = [
    { icon: User, label: 'Name', value: PERSONAL_INFO.name },
    { icon: Calendar, label: 'Age', value: PERSONAL_INFO.age },
    { icon: MapPin, label: 'Location', value: PERSONAL_INFO.location },
    { icon: Briefcase, label: 'Role', value: 'Full-Stack Developer' },
    { icon: GraduationCap, label: 'Education', value: 'BCA (CSE)' },
    { icon: Heart, label: 'Interests', value: 'Writing & Singing' }
  ];

  return (
    <section id="about" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Image Side */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary to-secondary rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src="/input_file_2.png"
                alt="Ankit Bishnoi"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <h3 className="text-2xl font-bold">{PERSONAL_INFO.name}</h3>
                <p className="text-slate-300">Entrepreneur & Developer</p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">
                About <span className="gradient-text">Me</span>
              </h2>
              <p className="text-xl font-medium text-slate-600 dark:text-slate-400">
                {PERSONAL_INFO.role}
              </p>
            </div>

            <div className="space-y-6 text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
              <p>{PERSONAL_INFO.about}</p>
              <p>{PERSONAL_INFO.journey}</p>
              <p className="font-semibold text-primary">
                Founder of "{PERSONAL_INFO.founder.split("'")[1]}"
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {infoItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
