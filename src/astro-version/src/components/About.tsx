import React from 'react';
import { motion } from 'motion/react';
import { translations, Language } from '../utils/translations';

interface AboutProps {
  lang: Language;
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const t = translations[lang].about;

  return (
    <section className="relative w-full h-full flex items-center bg-black py-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-20 h-full flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative hidden md:block"
          >
            <div className="aspect-[4/5] w-full relative overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1624983832014-04ee5bec8508?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHcmlmZml0aCUyME9ic2VydmF0b3J5JTIwZXh0ZXJpb3IlMjBBcnQlMjBEZWNvJTIwZGV0YWlsc3xlbnwxfHx8fDE3NjU0ODk1MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Griffith Observatory Art Deco Architecture"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute top-0 right-0 p-4 bg-black/50 backdrop-blur-md border-l border-b border-zinc-800">
                <span className="text-xs text-zinc-300 tracking-widest">{t.est}</span>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col justify-center h-full md:h-auto overflow-y-auto md:overflow-visible no-scrollbar">
             <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-zinc-500 text-sm tracking-[0.3em] uppercase mb-6"
            >
              {t.subtitle}
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-light text-white mb-8"
            >
              <span className="whitespace-pre-line">{t.title}</span>
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6 text-zinc-400 font-light text-lg leading-relaxed"
            >
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </motion.div>

            <motion.div
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ duration: 0.8, delay: 0.6 }}
               className="mt-12 grid grid-cols-2 gap-8 border-t border-zinc-900 pt-8"
            >
                <div>
                    <h3 className="text-3xl font-thin text-white mb-2">1,134 ft</h3>
                    <p className="text-zinc-600 text-xs uppercase tracking-widest">{t.statAltitude}</p>
                </div>
                <div>
                    <h3 className="text-3xl font-thin text-white mb-2">1.6M</h3>
                    <p className="text-zinc-600 text-xs uppercase tracking-widest">{t.statNights}</p>
                </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
