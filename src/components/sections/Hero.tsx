import React from 'react';
import { motion } from 'motion/react';
import { Typewriter } from 'react-simple-typewriter';
import { PERSONAL_INFO } from '../../constants';
import { ArrowRight, Download, Github, Linkedin, Twitter, Instagram } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 2, delay: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 text-left space-y-6"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase"
          >
            Welcome to my world
          </motion.span>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight">
            I'm <span className="gradient-text">{PERSONAL_INFO.name}</span>
          </h1>

          <div className="text-xl md:text-3xl font-medium text-slate-600 dark:text-slate-400 h-12">
            <Typewriter
              words={[
                'Full-Stack Developer',
                'Entrepreneur',
                'Prompt Engineer',
                'Creative Artist',
                'Writer & Singer'
              ]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>

          <p className="max-w-xl text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
            {PERSONAL_INFO.tagline}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-8"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/25 hover:scale-105 transition-transform flex items-center gap-2"
            >
              View My Work <ArrowRight size={20} />
            </a>
            <a
              href={PERSONAL_INFO.certificateImage}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2 border border-slate-200 dark:border-slate-700"
            >
              View Certificate <Download size={20} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex gap-6 pt-12"
          >
            {[
              { icon: Github, href: PERSONAL_INFO.socials.github },
              { icon: Linkedin, href: PERSONAL_INFO.socials.linkedin },
              { icon: Twitter, href: PERSONAL_INFO.socials.twitter },
              { icon: Instagram, href: PERSONAL_INFO.socials.instagram }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: '#3b82f6' }}
                className="text-slate-400 hover:text-primary transition-colors"
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:w-1/2 relative"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
            {/* Decorative Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-4 border-2 border-dashed border-primary/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-8 border-2 border-dashed border-secondary/20 rounded-full"
            />
            
            {/* Image Container */}
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl relative z-10">
              <img
                src={PERSONAL_INFO.profileImage}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl z-20 border border-slate-100 dark:border-slate-700"
            >
              <span className="text-2xl">🚀</span>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl z-20 border border-slate-100 dark:border-slate-700"
            >
              <span className="text-2xl">💻</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-slate-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
