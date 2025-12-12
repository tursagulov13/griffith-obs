export type Language = "en" | "ru";

export const translations = {
  en: {
    nav: [
      "Observatory",
      "Legacy",
      "Events",
      "Calendar",
      "Gallery",
      "Coordinates",
    ],
    hero: {
      subtitle: "01 / Observatory",
      title: "Gateway to the",
      titleHighlight: "Cosmos",
      description:
        "Inspiring everyone to observe, ponder, and understand the sky. Perched on Mount Hollywood, we offer the best views of Los Angeles and the universe beyond.",
      bookBtn: "Get Tickets",
      moreBtn: "Plan Visit",
    },
    about: {
      subtitle: "02 / Legacy",
      title: "A Los Angeles Icon",
      p1: "A masterpiece of Art Deco and Greek Revival architecture, Griffith Observatory has been a beloved civic gathering place since opening in 1935. It was the vision of Colonel Griffith J. Griffith, who believed astronomy should be accessible to all.",
      p2: "Home to the Zeiss 12-inch refracting telescope—visited by more people than any other telescope on Earth—and the mesmerizing Foucault Pendulum, the Observatory sits 1,134 feet above sea level, bridging the gap between the city and the stars.",
      statAltitude: "Elevation",
      statNights: "Yearly Visitors",
      est: "EST. 1935",
    },
    tours: {
      subtitle: "03 / Events",
      title: "Events",
      viewSchedule: "Full Schedule",
      items: [
        {
          title: "Stars & Planetary Systems",
          description: "Studying the birth and evolution of stars and exoplanets.",
          date: "Mon, Wed, Fri | 22:00",
          price: "$15",
        },
        {
          title: "Galaxies & Deep Universe",
          description: "Observing galaxies and quasars to understand cosmic structure.",
          date: "Tue, Thu | 23:00",
          price: "$25",
        },
        {
          title: "Solar System Small Bodies",
          description: "Tracking asteroids and comets to assess threats to Earth.",
          date: "Sat, Sun | 22:30",
          price: "$35",
        },
      ],
    },
    calendar: {
      subtitle: "04 / Calendar",
      title: "Schedule",
      book: "Book",
    },
    gallery: {
      subtitle: "05 / Gallery",
      title: "Through the Lens",
    },
    contacts: {
      subtitle: "06 / Coordinates",
      title: "Plan Your Journey",
      location: {
        title: "Address",
        text: "2800 East Observatory Road\nLos Angeles, CA 90027",
      },
      hours: {
        title: "Building Hours",
        text: "Tue - Fri: 12:00 PM - 10:00 PM\nSat - Sun: 10:00 AM - 10:00 PM",
      },
      info: {
        title: "Admission",
        text: "Admission to the building, grounds, and telescopes is always FREE. Planetarium tickets are sold only at the Observatory.",
      },
      footer: {
        desc: "Griffith Observatory is owned and operated by the City of Los Angeles, Department of Recreation and Parks.",
        rights: "© 2025 Griffith Observatory. All rights reserved.",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
      },
    },
  },
  ru: {
    nav: [
      "Обсерватория",
      "Наследие",
      "События",
      "Календарь",
      "Галерея",
      "Координаты",
    ],
    hero: {
      subtitle: "01 / Обсерватория",
      title: "Врата в",
      titleHighlight: "Космос",
      description:
        "Вдохновляя каждого наблюдать, размышлять и понимать небо. Расположенная на горе Голливуд, обсерватория предлагает лучшие виды на Лос-Анджелес и вселенную.",
      bookBtn: "Билеты",
      moreBtn: "Спланировать",
    },
    about: {
      subtitle: "02 / Наследие",
      title: "Икона Лос-Анджелеса",
      p1: "Шедевр архитектуры ар-деко и греческого возрождения, Обсерватория Гриффита является любимым местом горожан с момента открытия в 1935 году. Это было видение полковника Гриффита Дж. Гриффита, который верил, что астрономия должна быть доступна всем.",
      p2: "Здесь находится 12-дюймовый телескоп Zeiss, в который посмотрело больше людей, чем в любой другой телескоп на Земле, и завораживающий маятник Фуко. Обсерватория стоит на высоте 1134 фута, соединяя город со звездами.",
      statAltitude: "Высота (футов)",
      statNights: "Посетителей в год",
      est: "ОСН. 1935",
    },
    tours: {
      subtitle: "03 / События",
      title: "События",
      viewSchedule: "Расписание",
      items: [
        {
          title: "Звёзды и планетные системы",
          description: "Изучают рождение, эволюцию звёзд, а также планеты и экзопланеты.",
          date: "Пн, Ср, Пт | 22:00",
          price: "1500 ₽",
        },
        {
          title: "Галактики и объекты далёкой Вселенной",
          description: "Наблюдают галактики, квазары и активные ядра для понимания Вселенной.",
          date: "Вт, Чт | 23:00",
          price: "2500 ₽",
        },
        {
          title: "Малые тела Солнечной системы",
          description: "Следят за астероидами и кометами для оценки потенциальных угроз Земле.",
          date: "Сб, Вс | 22:30",
          price: "3500 ₽",
        },
      ],
    },
    calendar: {
      subtitle: "04 / Календарь",
      title: "Расписание",
      book: "Запись",
    },
    gallery: {
      subtitle: "05 / Галерея",
      title: "Через объектив",
      date: "Through the Lens",
    },
    contacts: {
      subtitle: "06 / Координаты",
      title: "Спланируйте визит",
      location: {
        title: "Адрес",
        text: "2800 East Observatory Road\nLos Angeles, CA 90027",
      },
      hours: {
        title: "Часы работы",
        text: "Вт - Пт: 12:00 - 22:00\nСб - Вс: 10:00 - 22:00",
      },
      info: {
        title: "Вход",
        text: "Вход в здание и к телескопам ВСЕГДА БЕСПЛАТНЫЙ. Билеты в планетарий продаются только в здании обсерватории.",
      },
      footer: {
        desc: "Обсерватория Гриффита принадлежит и управляется Департаментом отдыха и парков города Лос-Анджелес.",
        rights: "© 2025 Griffith Observatory. Все права защищены.",
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
      },
    },
  },
};
