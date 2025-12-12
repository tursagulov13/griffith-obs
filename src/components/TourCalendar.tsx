import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Clock, Ticket, X } from 'lucide-react';
import { Language, translations } from '../utils/translations';

interface TourCalendarProps {
  lang: Language;
}

interface CalendarTour {
    title: string;
    time: string;
    price: string;
    description?: string;
    color: string;
}

export const TourCalendar: React.FC<TourCalendarProps> = ({ lang }) => {
  const [monthIndex, setMonthIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  
  const t = translations[lang].calendar || { 
      subtitle: '04 / Schedule', 
      title: 'Mission Calendar',
      book: 'Book'
  };

  const currentDate = new Date();
  const displayedDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + monthIndex, 1);
  
  const daysInMonth = new Date(displayedDate.getFullYear(), displayedDate.getMonth() + 1, 0).getDate();
  const startDay = new Date(displayedDate.getFullYear(), displayedDate.getMonth(), 1).getDay(); 
  
  const monthNames = lang === 'en' 
    ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    : ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

  const weekDays = lang === 'en'
    ? ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
    : ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

  const getTourInfo = (day: number): CalendarTour | null => {
      const date = new Date(displayedDate.getFullYear(), displayedDate.getMonth(), day);
      const dayOfWeek = date.getDay(); // 0 = Sun, 1 = Mon, ...
      const toursList = translations[lang].tours.items;
      
      // Item 1: Stars & Planetary Systems (Mon, Wed, Fri) -> 1, 3, 5
      if ([1, 3, 5].includes(dayOfWeek)) {
          return { 
              title: toursList[0].title, 
              time: '22:00',
              price: toursList[0].price,
              description: toursList[0].description,
              color: 'bg-white'
          };
      }
      // Item 2: Galaxies (Tue, Thu) -> 2, 4
      if ([2, 4].includes(dayOfWeek)) {
           return { 
              title: toursList[1].title, 
              time: '23:00',
              price: toursList[1].price,
              description: toursList[1].description,
              color: 'bg-blue-400'
          };
      }
      // Item 3: Asteroids (Sat, Sun) -> 6, 0
      if ([0, 6].includes(dayOfWeek)) {
           return { 
              title: toursList[2].title, 
              time: '22:30',
              price: toursList[2].price,
              description: toursList[2].description,
              color: 'bg-orange-400'
          };
      }
      return null;
  };

  // Select the first available tour when month changes
  useEffect(() => {
      for (let i = 1; i <= daysInMonth; i++) {
          if (getTourInfo(i)) {
              setSelectedDate(i);
              break;
          }
      }
  }, [monthIndex, daysInMonth, lang]);

  // Lock body scroll when booking modal is open
  useEffect(() => {
    if (isBookingOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isBookingOpen]);

  const nextMonth = () => {
    if (monthIndex < 2) setMonthIndex(prev => prev + 1);
  };

  const prevMonth = () => {
    if (monthIndex > 0) setMonthIndex(prev => prev - 1);
  };

  const activeTour = selectedDate ? getTourInfo(selectedDate) : null;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to a backend
    alert('Booking request received! We will contact you shortly.');
    setIsBookingOpen(false);
  };

  return (
    <section className="relative w-full h-full flex flex-col bg-zinc-950 text-white overflow-y-auto md:overflow-hidden no-scrollbar">
      {/* 
         Increased mobile top padding to pt-48 (192px) to ensure no overlap with fixed header.
         Using md:pt-20 to reset for desktop.
      */}
      <div className="container mx-auto px-6 md:px-20 min-h-full md:h-full flex flex-col z-10 pt-48 pb-20 md:py-20">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-8 md:mb-12 shrink-0">
           <div>
             <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-zinc-500 text-sm tracking-[0.3em] uppercase mb-2 block"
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
        </div>

        {/* Split Content */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 md:flex-1 md:min-h-0">
            
            {/* Left Column: Minimal Calendar Grid */}
            <div className="flex-1 flex flex-col max-w-md w-full mx-auto md:mx-0">
                 <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-light tracking-widest uppercase">
                        {monthNames[displayedDate.getMonth()]} 
                    </h3>
                    <div className="flex gap-4">
                        <button onClick={prevMonth} disabled={monthIndex === 0} className={`hover:text-zinc-400 transition-colors ${monthIndex === 0 ? 'opacity-20' : ''}`}><ChevronLeft /></button>
                        <button onClick={nextMonth} disabled={monthIndex === 2} className={`hover:text-zinc-400 transition-colors ${monthIndex === 2 ? 'opacity-20' : ''}`}><ChevronRight /></button>
                    </div>
                </div>

                <div className="grid grid-cols-7 mb-4">
                    {weekDays.map((day, i) => (
                        <div key={i} className="text-zinc-600 text-center text-xs font-light uppercase tracking-widest pb-4">
                            {day}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-y-4 md:gap-y-6">
                    {/* Empty slots */}
                    {Array.from({ length: startDay }).map((_, i) => (
                        <div key={`empty-${i}`} />
                    ))}

                    {/* Days */}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const tour = getTourInfo(day);
                        const isSelected = selectedDate === day;
                        
                        return (
                            <div 
                                key={day} 
                                onClick={() => tour && setSelectedDate(day)}
                                className={`
                                    relative flex flex-col items-center justify-center h-10 w-10 mx-auto rounded-full transition-all duration-300
                                    ${tour ? 'cursor-pointer hover:bg-zinc-900' : 'opacity-20 cursor-default'}
                                    ${isSelected ? 'bg-white text-black scale-110' : ''}
                                `}
                            >
                                <span className={`text-sm ${isSelected ? 'font-bold' : 'font-light'}`}>
                                    {day}
                                </span>
                                
                                {/* Dot indicator for tour days (if not selected) */}
                                {tour && !isSelected && (
                                    <div className={`absolute -bottom-1 w-1 h-1 rounded-full ${tour.color}`} />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Right Column: Selected Tour Details */}
            <div className="flex-1 flex flex-col justify-center md:border-l md:border-zinc-900 md:pl-12 min-h-[300px] md:min-h-0">
                <AnimatePresence mode='wait'>
                    {activeTour ? (
                        <motion.div 
                            key={selectedDate}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col h-full justify-center"
                        >
                            <div className="text-zinc-500 text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Clock size={16} />
                                <span className="ml-2">{activeTour.time}</span>
                                <span className="mx-2">•</span>
                                <Ticket size={16} />
                                <span className="ml-2">{activeTour.price}</span>
                            </div>

                            <h3 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
                                {activeTour.title}
                            </h3>

                            <p className="text-zinc-400 text-lg font-light leading-relaxed mb-8 max-w-md">
                                {activeTour.description}
                            </p>

                            <button 
                                onClick={() => setIsBookingOpen(true)}
                                className="self-start border border-white text-white px-8 py-3 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300"
                            >
                                {t.book}
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center text-zinc-700 h-full"
                        >
                            <p className="uppercase tracking-widest text-sm">No missions on this date</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>

        {/* Booking Modal */}
        <AnimatePresence>
            {isBookingOpen && activeTour && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsBookingOpen(false)}
                    className="absolute inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 cursor-pointer"
                >
                    <motion.div 
                        initial={{ scale: 0.95, opacity: 0, y: 10 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 10 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-zinc-950 border border-zinc-800 p-8 md:p-12 max-w-lg w-full relative shadow-2xl overflow-y-auto max-h-[90vh] cursor-default"
                    >
                        {/* Accent Line */}
                        <div className={`absolute top-0 left-0 w-full h-1 ${activeTour.color}`} />

                        <button 
                            onClick={() => setIsBookingOpen(false)} 
                            className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
                        >
                            <X size={24} />
                        </button>
                        
                        <div className="mb-8">
                             <span className="text-zinc-500 text-xs tracking-[0.2em] uppercase block mb-3">
                                {lang === 'en' ? 'Confirm Reservation' : 'Подтверждение'}
                            </span>
                            <h3 className="text-3xl text-white font-light uppercase tracking-wider mb-4 leading-none">
                                {activeTour.title}
                            </h3>
                            
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-400 font-light border-t border-zinc-900 pt-4">
                                <div className="flex items-center gap-2">
                                    <span className="uppercase tracking-widest text-xs text-zinc-600">Date</span>
                                    <span className="text-white">{selectedDate} {monthNames[displayedDate.getMonth()]}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="uppercase tracking-widest text-xs text-zinc-600">Time</span>
                                    <span className="text-white">{activeTour.time}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="uppercase tracking-widest text-xs text-zinc-600">Price</span>
                                    <span className="text-white">{activeTour.price}</span>
                                </div>
                            </div>
                        </div>

                        <form className="space-y-6" onSubmit={handleBookingSubmit}>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">
                                    {lang === 'en' ? 'Full Name' : 'Имя'}
                                </label>
                                <input 
                                    required
                                    type="text" 
                                    className="w-full bg-zinc-900/50 border border-zinc-800 p-4 text-white text-sm focus:outline-none focus:border-white focus:bg-zinc-900 transition-all placeholder:text-zinc-700 font-light" 
                                    placeholder={lang === 'en' ? 'ENTER YOUR NAME' : 'ВВЕДИТЕ ИМЯ'} 
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">
                                    Email
                                </label>
                                <input 
                                    required
                                    type="email" 
                                    className="w-full bg-zinc-900/50 border border-zinc-800 p-4 text-white text-sm focus:outline-none focus:border-white focus:bg-zinc-900 transition-all placeholder:text-zinc-700 font-light" 
                                    placeholder="EMAIL@EXAMPLE.COM" 
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">
                                    {lang === 'en' ? 'Number of Tickets' : 'Количество билетов'}
                                </label>
                                <input 
                                    required
                                    type="number" 
                                    min="1" 
                                    max="10" 
                                    defaultValue="1" 
                                    className="w-full bg-zinc-900/50 border border-zinc-800 p-4 text-white text-sm focus:outline-none focus:border-white focus:bg-zinc-900 transition-all font-light" 
                                />
                            </div>
                            
                            <button 
                                type="submit" 
                                className="w-full bg-white text-black py-4 uppercase tracking-[0.2em] text-xs hover:bg-zinc-200 transition-colors mt-8 font-bold"
                            >
                                {lang === 'en' ? 'Complete Booking' : 'Завершить бронирование'}
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
      </div>
    </section>
  );
};
