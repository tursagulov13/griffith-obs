import React, { useRef, useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Tours } from './components/Tours';
import { TourCalendar } from './components/TourCalendar';
import { Gallery } from './components/Gallery';
import { Contacts } from './components/Contacts';
import { Navigation } from './components/Navigation';
import { Cursor } from './components/Cursor';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, Globe } from 'lucide-react';
import { translations, Language } from './utils/translations';

const SECTIONS_COUNT = 6;

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const isScrolling = useRef(false);
  const touchStartY = useRef(0);

  // Helper to check if an element is scrollable and at the boundary
  const isScrollable = (element: HTMLElement | null, direction: 'up' | 'down'): boolean => {
      if (!element) return false;
      
      const overflowY = window.getComputedStyle(element).overflowY;
      const isScrollableY = overflowY === 'auto' || overflowY === 'scroll';
      
      if (isScrollableY) {
          if (direction === 'down') {
              // Check if we can scroll down more
              if (element.scrollTop + element.clientHeight < element.scrollHeight - 1) {
                  return true;
              }
          } else {
              // Check if we can scroll up more
              if (element.scrollTop > 0) {
                  return true;
              }
          }
      }
      
      return isScrollable(element.parentElement, direction);
  };

  const scrollToSection = (index: number) => {
    if (index >= 0 && index < SECTIONS_COUNT) {
      setCurrentSection(index);
      setIsMenuOpen(false);
    }
  };

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'ru' : 'en');
  };

  useEffect(() => {
    document.title = "Griffith Observatory";
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', "Gateway to the Cosmos. Inspiring everyone to observe, ponder, and understand the sky.");
    
    let linkIcon = document.querySelector('link[rel="icon"]');
    if (!linkIcon) {
        linkIcon = document.createElement('link');
        linkIcon.setAttribute('rel', 'icon');
        document.head.appendChild(linkIcon);
    }
    linkIcon.setAttribute('href', '/favicon.svg');
    linkIcon.setAttribute('type', 'image/svg+xml');
  }, []);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling.current) return;
      if (isMenuOpen) return;

      const direction = e.deltaY > 0 ? 'down' : 'up';
      const target = e.target as HTMLElement;
      
      if (isScrollable(target, direction)) {
          return; 
      }

      e.preventDefault();

      if (Math.abs(e.deltaY) < 20) return;

      isScrolling.current = true;
      
      if (direction === 'down' && currentSection < SECTIONS_COUNT - 1) {
        setCurrentSection(prev => prev + 1);
      } else if (direction === 'up' && currentSection > 0) {
        setCurrentSection(prev => prev - 1);
      }

      setTimeout(() => {
        isScrolling.current = false;
      }, 1200); 
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
        if (isMenuOpen) return;
        
        const touchEndY = e.touches[0].clientY;
        const deltaY = touchStartY.current - touchEndY;
        const direction = deltaY > 0 ? 'down' : 'up';

        if (Math.abs(deltaY) < 10) return;

        const target = e.target as HTMLElement;
         if (isScrollable(target, direction)) {
             return;
         }

        if (isScrolling.current) {
            e.preventDefault(); 
            return; 
        }

        if (Math.abs(deltaY) > 50) {
             e.preventDefault();
             isScrolling.current = true;
             
             if (direction === 'down' && currentSection < SECTIONS_COUNT - 1) {
                setCurrentSection(prev => prev + 1);
             } else if (direction === 'up' && currentSection > 0) {
                setCurrentSection(prev => prev - 1);
             }
             
             setTimeout(() => {
                isScrolling.current = false;
              }, 1000);
        }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    const handleKeyDown = (e: KeyboardEvent) => {
        if (isMenuOpen) return;
        
        // Allow default behavior if focused on inputs (though we have none yet)
        if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

        if (['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
            
            if (isScrolling.current) return;

            isScrolling.current = true;

            if ((e.key === 'ArrowDown' || e.key === 'ArrowRight') && currentSection < SECTIONS_COUNT - 1) {
                setCurrentSection(prev => prev + 1);
            } else if ((e.key === 'ArrowUp' || e.key === 'ArrowLeft') && currentSection > 0) {
                setCurrentSection(prev => prev - 1);
            }

             setTimeout(() => {
                isScrolling.current = false;
              }, 1000);
        }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSection, isMenuOpen]);

  return (
    <div className="relative bg-black text-white h-screen w-screen overflow-hidden font-sans selection:bg-white selection:text-black cursor-none">
      
      {/* Custom Cursor - Only visible on devices with mouse */}
      <div className="hidden md:block">
        <Cursor />
      </div>
      
      {/* Header (Logo + Mobile Menu Toggle) */}
      <div className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 pointer-events-none mix-blend-difference">
        <button 
          onClick={() => scrollToSection(0)}
          className="text-xl font-bold tracking-tighter uppercase pointer-events-auto hover:opacity-70 transition-opacity text-white cursor-none"
        >
          Griffith Obs
        </button>
        
        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden pointer-events-auto text-white hover:opacity-70 transition-opacity"
        >
          {isMenuOpen ? <X size={24}/> : <MenuIcon size={24}/>}
        </button>
      </div>

      {/* Desktop Top Right Menu Button & Language Switcher */}
      <div className="fixed top-6 right-6 z-40 hidden md:flex items-center gap-6">
         <button 
            onClick={toggleLanguage}
            className="text-xs uppercase tracking-[0.2em] hover:text-zinc-400 transition-colors text-white mix-blend-difference flex items-center gap-2 cursor-none"
         >
             <span className={lang === 'en' ? 'font-bold' : 'text-zinc-500'}>EN</span>
             <span className="text-zinc-600">/</span>
             <span className={lang === 'ru' ? 'font-bold' : 'text-zinc-500'}>RU</span>
         </button>

         <button 
            onClick={() => setIsMenuOpen(true)}
            className="text-xs uppercase tracking-[0.2em] hover:text-zinc-400 transition-colors text-white mix-blend-difference cursor-none"
         >
            {lang === 'en' ? 'Menu' : 'Меню'}
         </button>
      </div>

      {/* Side Navigation (Desktop) - Hidden when menu is open */}
      {!isMenuOpen && (
          <Navigation 
            currentSection={currentSection} 
            totalSections={SECTIONS_COUNT} 
            scrollToSection={scrollToSection} 
            lang={lang}
          />
      )}

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-zinc-950 z-[60] flex flex-col items-center justify-center cursor-none"
          >
            {/* Close Button inside Overlay */}
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-zinc-400 transition-colors p-2 cursor-none"
            >
              <X size={32} />
            </button>

            <nav className="flex flex-col gap-8 text-center">
              {translations[lang].nav.map((item, idx) => (
                <button 
                  key={idx}
                  onClick={() => scrollToSection(idx)}
                  className="text-3xl md:text-5xl font-light text-white uppercase tracking-widest hover:text-zinc-500 transition-colors cursor-none"
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Language Switcher in Mobile Menu (Optional, since we have desktop one, but nice for mobile users) */}
            <button 
              onClick={toggleLanguage}
              className="mt-16 flex items-center gap-2 text-zinc-500 hover:text-white transition-colors border border-zinc-800 px-6 py-2 rounded-full uppercase text-sm tracking-widest md:hidden"
            >
              <Globe size={16} />
              <span>{lang === 'en' ? 'English' : 'Русский'}</span>
            </button>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Fullpage Container */}
      <motion.div 
        animate={{ y: `-${currentSection * 100}%` }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} 
        className="h-full w-full"
      >
        <div className="h-screen w-full relative overflow-hidden"><Hero scrollToSection={scrollToSection} lang={lang} /></div>
        <div className="h-screen w-full relative overflow-hidden"><About lang={lang} /></div>
        <div className="h-screen w-full relative overflow-hidden"><Tours lang={lang} scrollToSection={scrollToSection} /></div>
        <div className="h-screen w-full relative overflow-hidden"><TourCalendar lang={lang} /></div>
        <div className="h-screen w-full relative overflow-hidden"><Gallery lang={lang} /></div>
        <div className="h-screen w-full relative overflow-hidden"><Contacts lang={lang} /></div>
      </motion.div>
    </div>
  );
}
