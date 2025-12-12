import React from 'react';
import { Language, translations } from '../utils/translations';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  currentSection: number;
  totalSections: number;
  scrollToSection: (index: number) => void;
  lang: Language;
}

export const Navigation: React.FC<NavigationProps> = ({ currentSection, totalSections, scrollToSection, lang }) => {
  const navItems = translations[lang].nav;

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-6 mix-blend-difference text-white">
      {/* Number */}
      <span className="text-xs uppercase tracking-[0.2em] font-bold">
        {`0${currentSection + 1}`}
      </span>

      {/* Progress Line */}
      <div className="h-32 w-[1px] bg-white/20 relative">
          <motion.div 
            className="absolute top-0 left-0 w-full bg-white"
            initial={false}
            animate={{ height: `${((currentSection + 1) / totalSections) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
      </div>

      {/* Vertical Text Name */}
      <div className="h-32 flex items-start justify-center overflow-hidden relative w-6">
         <AnimatePresence mode="popLayout">
            <motion.span 
                key={currentSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="text-xs uppercase tracking-[0.3em] whitespace-nowrap absolute top-0"
                style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', rotate: '180deg' }}
            >
                {navItems[currentSection]}
            </motion.span>
         </AnimatePresence>
      </div>
    </div>
  );
};
