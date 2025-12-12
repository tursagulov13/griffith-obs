import React from 'react';
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { motion } from 'motion/react';
import { translations, Language } from '../utils/translations';

const images = [
    "https://images.unsplash.com/photo-1709408634703-c44e7c29006e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlc2NvcGUlMjB2aWV3JTIwbW9vbiUyMGNyYXRlciUyMGdyb3VuZCUyMGJhc2VkfGVufDF8fHx8MTc2NTQ5MTAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1640984756059-7303641db7cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlc2NvcGUlMjB2aWV3JTIwc2F0dXJuJTIwcmluZ3MlMjBhbWF0ZXVyfGVufDF8fHx8MTc2NTQ5MTAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1708257106562-383fb13624a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlc2NvcGUlMjB2aWV3JTIwanVwaXRlciUyMG1vb25zfGVufDF8fHx8MTc2NTQ5MTAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1712508819113-5c1c9213fb38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlc2NvcGUlMjB2aWV3JTIwb3Jpb24lMjBuZWJ1bGElMjBncm91bmQlMjBiYXNlZHxlbnwxfHx8fDE3NjU0OTEwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1614910767616-d11ce66fcb5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlc2NvcGUlMjB2aWV3JTIwYW5kcm9tZWRhJTIwZ2FsYXh5JTIwZ3JvdW5kJTIwYmFzZWR8ZW58MXx8fHwxNzY1NDkxMDM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1605968792363-4df2c0b8bf9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlc2NvcGUlMjB2aWV3JTIwcGxlaWFkZXMlMjBzdGFyJTIwY2x1c3RlcnxlbnwxfHx8fDE3NjU0OTEwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
];

interface GalleryProps {
  lang: Language;
}

export const Gallery: React.FC<GalleryProps> = ({ lang }) => {
  const t = translations[lang].gallery;

  return (
    <section className="relative w-full h-full flex flex-col justify-center bg-zinc-950 py-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-20 h-full flex flex-col">
         <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-8 md:mb-12 shrink-0"
         >
            <span className="text-zinc-500 text-sm tracking-[0.3em] uppercase mb-4 block">{t.subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-light text-white">{t.title}</h2>
         </motion.div>

         {/* Scrollable Container */}
         <div 
           className="flex-1 overflow-y-auto pr-4 no-scrollbar"
           onWheel={(e) => {
             // Let window handler manage this, but prevent propagation if valid scroll
           }}
         >
             <ResponsiveMasonry
                    columnsCountBreakPoints={{350: 1, 750: 2, 900: 3}}
                >
                <Masonry gutter="20px">
                    {images.map((image, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className="overflow-hidden bg-zinc-900"
                        >
                            <img
                                src={image}
                                style={{width: "100%", display: "block"}}
                                alt="Gallery item"
                                className="hover:scale-105 transition-transform duration-700 opacity-70 hover:opacity-100"
                            />
                        </motion.div>
                    ))}
                </Masonry>
            </ResponsiveMasonry>
         </div>
      </div>
    </section>
  );
};
