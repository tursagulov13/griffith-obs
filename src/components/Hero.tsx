import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { translations, Language } from '../utils/translations';

interface HeroProps {
  scrollToSection: (index: number) => void;
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ scrollToSection, lang }) => {
  const t = translations[lang].hero;

  return (
    <section className="relative w-full h-full flex flex-col justify-center px-6 md:px-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1558635264-752bad442a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHcmlmZml0aCUyME9ic2VydmF0b3J5JTIwYnVpbGRpbmclMjBuaWdodCUyMExvcyUyMEFuZ2VsZXN8ZW58MXx8fHwxNzY1NDg4OTk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
          alt="Griffith Observatory Night" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-zinc-400 text-sm md:text-base tracking-[0.3em] uppercase mb-4 block"
        >
          {t.subtitle}
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-light text-white leading-tight mb-8"
        >
          {t.title} <br />
          <span className="font-light">{t.titleHighlight}</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-zinc-300 text-lg md:text-xl max-w-xl font-light leading-relaxed mb-12"
        >
          {t.description}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button 
            onClick={() => scrollToSection(2)}
            className="group relative px-8 py-4 bg-white text-black text-sm tracking-widest uppercase hover:bg-zinc-200 transition-colors"
          >
            {translations[lang].tours.title}
            <ArrowRight className="inline-block ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          
          <button 
            onClick={() => scrollToSection(3)}
            className="group px-8 py-4 bg-black border border-zinc-700 text-white text-sm tracking-widest uppercase hover:bg-zinc-900 transition-colors"
          >
            {t.moreBtn}
          </button>
        </motion.div>
      </div>
    </section>
  );
};
