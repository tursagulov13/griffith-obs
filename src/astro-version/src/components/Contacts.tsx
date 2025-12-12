import React from 'react';
import { motion } from 'motion/react';
import { translations, Language } from '../utils/translations';

interface ContactsProps {
  lang: Language;
}

export const Contacts: React.FC<ContactsProps> = ({ lang }) => {
  const t = translations[lang].contacts;

  return (
    <section className="relative w-full h-full flex items-center bg-black pt-28 pb-20 md:py-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-20 h-full flex flex-col justify-between">
        
        {/* Main Content */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            
            {/* Map Area */}
            <div className="order-2 md:order-1 h-[40vh] md:h-full w-full bg-zinc-900 relative grayscale invert-[0.9] contrast-[0.8] opacity-60 hover:opacity-100 transition-opacity duration-700">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.3780373027584!2d-111.60046608479368!3d31.95799988122396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86d670603f0d014d%3A0x62b7193355554f6c!2sKitt%20Peak%20National%20Observatory!5e0!3m2!1sen!2sus!4v1625686000000!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy"
                    title="Observatory Location"
                    className="absolute inset-0"
                />
            </div>

            {/* Info Area */}
            <div className="flex flex-col justify-center order-1 md:order-2 space-y-12 md:space-y-16">
                <div>
                  <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-zinc-500 text-xs tracking-[0.3em] uppercase block mb-4"
                  >
                    {t.subtitle}
                  </motion.span>
                  
                  <motion.h2 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-4xl font-light text-white"
                  >
                    {t.title}
                  </motion.h2>
                </div>

                <div className="space-y-10">
                    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <h4 className="text-zinc-500 uppercase tracking-widest text-[10px] mb-4">{t.location.title}</h4>
                        <p className="text-white text-lg md:text-xl font-light whitespace-pre-line leading-relaxed">{t.location.text}</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <h4 className="text-zinc-500 uppercase tracking-widest text-[10px] mb-4">{t.hours.title}</h4>
                        <p className="text-white text-lg md:text-xl font-light whitespace-pre-line leading-relaxed">{t.hours.text}</p>
                    </motion.div>
                </div>
            </div>
        </div>

        {/* Footer */}
        <div className="pt-12 mt-8 md:mt-0 border-t border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-zinc-600 text-[10px] uppercase tracking-wider">
                <div className="space-y-2">
                    <h2 className="text-white font-bold tracking-widest">OBSERVATORY</h2>
                    <p>{t.footer.desc}</p>
                </div>
                
                 <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                    <span>{t.footer.rights}</span>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};
