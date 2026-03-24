import React from 'react';
import { PERSONAL_INFO } from '../../constants';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl font-bold gradient-text">AB.</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xs">
            Building digital experiences with passion and precision.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
            Made with <Heart size={16} className="text-red-500 fill-red-500" /> by {PERSONAL_INFO.name}
          </p>
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className="flex gap-8">
          <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
          <a href="#projects" className="text-sm font-medium hover:text-primary transition-colors">Projects</a>
          <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
