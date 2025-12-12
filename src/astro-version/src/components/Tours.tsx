import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock } from 'lucide-react';
import { translations, Language } from '../utils/translations';

const tourImages = [
  "https://images.unsplash.com/photo-1760443267021-8df5fa55204e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFyJTIwZm9ybWF0aW9uJTIwbmVidWxhJTIwZXhvcGxhbmV0fGVufDF8fHx8MTc2NTQ5MDM4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1706800695764-f06756229672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVwJTIwZmllbGQlMjBnYWxheHklMjBxdWFzYXIlMjB1bml2ZXJzZXxlbnwxfHx8fDE3NjU0OTAzODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1710268470228-6d77e6d999b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Rlcm9pZCUyMGNvbWV0JTIwc3BhY2UlMjByb2NrfGVufDF8fHx8MTc2NTQ5MDM4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
];

interface ToursProps {
  lang: Language;
  scrollToSection: (index: number) => void;
}

export const Tours: React.FC<ToursProps> = ({ lang, scrollToSection }) => {
  const t = translations[lang].tours;
  const tours = t.items.map((item, index) => ({
    ...item,
    id: index + 1,
    image: tourImages[index]
  }));

  return (
    <section className="relative w-full h-full flex flex-col justify-center bg-zinc-950 py-20">
      <div className="container mx-auto px-6 md:px-20 h-full flex flex-col justify-center">
        <div className="mb-8 md:mb-16 flex justify-between items-end shrink-0">
           <div>
             <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-zinc-500 text-sm tracking-[0.3em] uppercase mb-4 block"
            >
              {t.subtitle}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-light text-white"
            >
              {t.title}
            </motion.h2>
           </div>
           <button 
             onClick={() => scrollToSection(3)}
             className="hidden md:block text-zinc-400 hover:text-white transition-colors text-sm tracking-widest uppercase border-b border-zinc-800 pb-1"
           >
             {t.viewSchedule}
           </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
            {tours.map((tour, index) => (
                <motion.div 
                key={tour.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative cursor-pointer flex flex-col h-full"
                >
                <div className="w-full h-64 md:h-80 bg-zinc-900 overflow-hidden mb-6 relative">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                    <img 
                    src={tour.image} 
                    alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1 border border-white/10">
                        <span className="text-white text-xs tracking-wider">{tour.price}</span>
                    </div>
                </div>
                
                <div className="flex flex-col flex-1 border-t border-zinc-800 pt-6">
                    <div className="flex items-center gap-2 mb-3 text-zinc-400 text-xs tracking-widest uppercase">
                        <Clock size={14} />
                        <span>{tour.date}</span>
                    </div>

                    <h3 className="text-2xl text-white font-light mb-3 group-hover:text-blue-400 transition-colors">
                        {tour.title}
                    </h3>
                    
                    <p className="text-zinc-500 text-sm leading-relaxed mb-6 flex-1">
                        {tour.description}
                    </p>

                    <div className="flex items-center justify-between group/btn">
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                scrollToSection(3);
                            }}
                            className="text-xs tracking-[0.2em] uppercase text-white border-b border-zinc-800 pb-1 group-hover/btn:border-white transition-colors hover:text-blue-400"
                        >
                            {translations[lang].calendar?.book || "Book"}
                        </button>
                    </div>
                </div>
                </motion.div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
};
