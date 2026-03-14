/**
 * ХАЛВА — Кафе-Чайхана
 * Design: «Шёлковый путь» — Центральноазиатский Модернизм
 * Palette: Saffron (#d4821a), Paprika, Cream, Dark Chocolate
 * Fonts: Cormorant Garamond (headings) + Nunito Sans (body)
 * Layout: Asymmetric sections with diagonal SVG dividers
 */

import { useState, useEffect, useRef } from "react";
import { motion, useInView, type Transition } from "framer-motion";

// ─── Images (CDN) ───────────────────────────────────────────────────────────
const IMG_HERO      = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437593130/eW8SWcdQJiKBpAkrkkZscq/halva-hero-h655gsBjnzYzSbssHd3akA.webp";
const IMG_INTERIOR  = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437593130/eW8SWcdQJiKBpAkrkkZscq/halva-interior-guM47NknT2dsRpdzeHdAJS.webp";
const IMG_SHASHLIK  = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437593130/eW8SWcdQJiKBpAkrkkZscq/halva-shashlik-Zs7R9kqwheKwrUfi6s4Goy.webp";
const IMG_PLOV      = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437593130/eW8SWcdQJiKBpAkrkkZscq/halva-plov-nDRoNC4R4UYsSbcVeATcr3.webp";
const IMG_TEA       = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437593130/eW8SWcdQJiKBpAkrkkZscq/halva-tea-L8gQbuMfzbWnqkmHNFabHj.webp";

// ─── Data ────────────────────────────────────────────────────────────────────
const menuCategories = [
  {
    title: "Горячие блюда",
    icon: "🔥",
    items: ["Шашлык", "Люля-кебаб", "Манты", "Лагман", "Плов", "На гриле"],
  },
  {
    title: "Закуски и салаты",
    icon: "🥗",
    items: ["Салаты", "Самса", "Картофель-фри"],
  },
  {
    title: "Первые блюда",
    icon: "🍲",
    items: ["Супы", "Лагман"],
  },
  {
    title: "Пицца",
    icon: "🍕",
    items: ["Пицца"],
  },
  {
    title: "Напитки",
    icon: "☕",
    items: ["Кофе с собой", "Чай с собой"],
  },
  {
    title: "Доставка",
    icon: "🛵",
    items: ["Пицца", "Шашлык", "Плов", "Салаты", "Супы", "Манты", "Узбекская кухня"],
  },
];

const reviews = [
  {
    name: "Камила Хизри",
    date: "18 ноября 2025",
    rating: 5,
    text: "Очень вкусное и недорогое место. Остались с мамой очень довольны. Быстро все приготовили и хорошо обсудили. Спасибо большое! Думаю, что мы ещё точно к вам вернёмся.",
    initials: "КХ",
    color: "bg-amber-600",
  },
  {
    name: "Дзмитрый Дзмитрый",
    date: "27 сентября 2025",
    rating: 5,
    text: "Место очень позитивное. Еда качественно приготовлена, порции полновесные. Всё превосходно. И нет пьяных лиц.",
    initials: "ДД",
    color: "bg-orange-700",
    badge: "Подтверждённый отзыв",
  },
  {
    name: "Андрей Иванчин",
    date: "17 июля 2025",
    rating: 5,
    text: "Случайно набрёл на эту чайхану. Вкусно было ооочень, просто разрыв моих вкусовых рецепторов!",
    initials: "АИ",
    color: "bg-red-700",
    badge: "Подтверждённый отзыв",
  },
  {
    name: "Вероника Краснова",
    date: "12 июля 2025",
    rating: 5,
    text: "Коллектив замечательный и отзывчивый!",
    initials: "ВК",
    color: "bg-rose-600",
  },
  {
    name: "Жамиля Абдрахмановна",
    date: "27 июня 2025",
    rating: 5,
    text: "Вкусная еда и халяльное.",
    initials: "ЖА",
    color: "bg-amber-700",
  },
  {
    name: "Амирхан Исламгалиев",
    date: "6 декабря 2025",
    rating: 5,
    text: "Вкусная еда.",
    initials: "АИ",
    color: "bg-yellow-700",
  },
];

const features = [
  { icon: "🕌", label: "Халяльная кухня" },
  { icon: "🌿", label: "Свежие продукты" },
  { icon: "👨‍🍳", label: "Восточная кухня" },
  { icon: "🍽️", label: "До 300 мест" },
  { icon: "💳", label: "Оплата картой" },
  { icon: "📶", label: "Wi-Fi для гостей" },
  { icon: "🎉", label: "Банкеты" },
  { icon: "🛵", label: "Доставка" },
];

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } as Transition,
  }),
};

// ─── Sub-components ───────────────────────────────────────────────────────────
function StarRating({ count = 5 }: { count?: number }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-500 text-sm">★</span>
      ))}
    </span>
  );
}

function SectionTitle({ subtitle, title, light = false }: { subtitle: string; title: string; light?: boolean }) {
  return (
    <div className="text-center mb-12">
      <p className={`text-sm font-semibold tracking-[0.2em] uppercase mb-2 ${light ? "text-amber-300" : "text-amber-600"}`}>
        {subtitle}
      </p>
      <h2
        className={`font-serif text-4xl md:text-5xl font-semibold leading-tight ${light ? "text-white" : "text-stone-800"}`}
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {title}
      </h2>
      <div className="ornament-divider mt-4 max-w-xs mx-auto">
        <span className={`text-lg ${light ? "text-amber-400" : "text-amber-500"}`}>✦</span>
      </div>
    </div>
  );
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: "О нас" },
    { href: "#menu", label: "Меню" },
    { href: "#reviews", label: "Отзывы" },
    { href: "#info", label: "Информация" },
    { href: "#contact", label: "Контакты" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-stone-900/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="text-2xl">🌙</span>
          <div>
            <span
              className="text-2xl font-bold text-amber-400 tracking-wide"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Халва
            </span>
            <span className="hidden sm:block text-[10px] text-amber-200/70 tracking-[0.15em] uppercase -mt-1">
              Кафе-Чайхана
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-stone-200 hover:text-amber-400 transition-colors duration-200 tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="tel:+7"
          className="hidden md:flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors duration-200"
        >
          Забронировать стол
        </a>

        {/* Burger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <div className={`w-6 h-0.5 bg-current mb-1.5 transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-6 h-0.5 bg-current mb-1.5 transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-current transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-stone-900/98 backdrop-blur-sm border-t border-stone-700 px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-stone-200 hover:text-amber-400 py-2 border-b border-stone-800 text-sm"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+7"
            className="mt-2 bg-amber-600 text-white text-center py-2.5 rounded text-sm font-semibold"
          >
            Забронировать стол
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={IMG_HERO}
          alt="Восточная кухня Халва"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-900/60 to-stone-950/85" />
      </div>

      {/* Geometric ornament */}
      <div className="absolute inset-0 pattern-overlay opacity-30" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 } as Transition}
          className="text-amber-400 text-sm tracking-[0.3em] uppercase mb-4 font-medium"
        >
          Кафе-Чайхана
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 } as Transition}
          className="text-6xl sm:text-7xl md:text-8xl font-bold text-white leading-none mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Халва
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 } as Transition}
          className="text-stone-200 text-lg md:text-xl max-w-xl mx-auto mb-3 leading-relaxed"
        >
          Настоящая восточная кухня — шашлык, плов, манты, лагман.
          Халяльное меню, уютная атмосфера, до 300 мест.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 } as Transition}
          className="text-amber-300 text-sm mb-10 tracking-wide"
        >
          Средний чек — 550 ₽ · Завтрак с 09:00 · Ланч с 12:00
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 } as Transition}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-8 py-3.5 rounded transition-all duration-200 hover:shadow-lg hover:shadow-amber-600/30 text-sm tracking-wide"
          >
            Посмотреть меню
          </a>
          <a
            href="#contact"
            className="border border-white/40 hover:border-amber-400 text-white hover:text-amber-400 font-semibold px-8 py-3.5 rounded transition-all duration-200 text-sm tracking-wide"
          >
            Забронировать стол
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 } as Transition}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-xs tracking-widest uppercase">Листайте</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent"
        />
      </motion.div>

      {/* Diagonal bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16 fill-[oklch(0.98_0.015_75)]">
          <path d="M0,60 L1440,0 L1440,60 Z" />
        </svg>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[oklch(0.98_0.015_75)]">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <AnimatedSection>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-stone-900/20">
                <img
                  src={IMG_INTERIOR}
                  alt="Интерьер кафе Халва"
                  className="w-full h-80 md:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-amber-600 text-white rounded-xl px-6 py-4 shadow-xl">
                <p className="text-3xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>4.5</p>
                <StarRating />
                <p className="text-xs mt-1 text-amber-100">на Яндекс Картах</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Text side */}
          <AnimatedSection>
            <p className="text-amber-600 text-sm font-semibold tracking-[0.2em] uppercase mb-3">О нас</p>
            <h2
              className="text-4xl md:text-5xl font-semibold text-stone-800 leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Вкус Востока<br />
              <em className="text-amber-600">в каждом блюде</em>
            </h2>
            <p className="text-stone-600 leading-relaxed mb-5 text-base">
              Кафе «Халва» — это уютная чайхана с настоящей восточной кухней. Мы готовим по традиционным рецептам: сочный шашлык на углях, ароматный плов, нежные манты и наваристый лагман.
            </p>
            <p className="text-stone-600 leading-relaxed mb-8 text-base">
              Всё меню — халяльное. Мы принимаем гостей на завтрак, бизнес-ланч и ужин, а также организуем банкеты до 300 человек.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-2 gap-3">
              {features.map((f) => (
                <div key={f.label} className="flex items-center gap-3 bg-amber-50 rounded-lg px-4 py-3 border border-amber-100">
                  <span className="text-xl">{f.icon}</span>
                  <span className="text-sm text-stone-700 font-medium">{f.label}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── Highlights (food photos) ─────────────────────────────────────────────────
function Highlights() {
  const items = [
    { img: IMG_SHASHLIK, title: "Шашлык", desc: "Сочное мясо на углях с ароматными специями" },
    { img: IMG_PLOV,     title: "Плов",   desc: "Традиционный узбекский плов с бараниной" },
    { img: IMG_TEA,      title: "Чайхана", desc: "Ароматный чай в традиционных пиалах" },
  ];

  return (
    <section className="py-20 md:py-28 bg-stone-900 relative overflow-hidden">
      <div className="absolute inset-0 pattern-overlay opacity-20" />
      <div className="container relative z-10">
        <AnimatedSection>
          <SectionTitle subtitle="Наши блюда" title="Вкус, который запоминается" light />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 mt-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3
                  className="text-2xl font-semibold text-white mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-stone-300 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Diagonal bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16 fill-[oklch(0.98_0.015_75)]">
          <path d="M1440,60 L0,0 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}

// ─── Menu ─────────────────────────────────────────────────────────────────────
function Menu() {
  return (
    <section id="menu" className="py-20 md:py-28 bg-[oklch(0.98_0.015_75)]">
      <div className="container">
        <AnimatedSection>
          <SectionTitle subtitle="Меню" title="Что мы готовим" />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="bg-white rounded-2xl p-6 shadow-md shadow-stone-200/80 border border-amber-100 hover:shadow-lg hover:shadow-amber-100 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{cat.icon}</span>
                <h3
                  className="text-xl font-semibold text-stone-800"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {cat.title}
                </h3>
              </div>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-stone-600 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Timing info */}
        <AnimatedSection className="mt-12">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="text-center md:text-left">
              <p className="text-amber-700 text-sm font-semibold tracking-widest uppercase mb-1">Время работы</p>
              <p className="text-stone-700 font-medium">Завтрак: 09:00 – 13:00</p>
              <p className="text-stone-700 font-medium">Бизнес-ланч: 12:00 – 16:00</p>
            </div>
            <div className="w-px h-12 bg-amber-200 hidden md:block" />
            <div className="text-center">
              <p className="text-amber-700 text-sm font-semibold tracking-widest uppercase mb-1">Средний чек</p>
              <p className="text-4xl font-bold text-stone-800" style={{ fontFamily: "'Cormorant Garamond', serif" }}>550 ₽</p>
            </div>
            <div className="w-px h-12 bg-amber-200 hidden md:block" />
            <div className="text-center md:text-right">
              <p className="text-amber-700 text-sm font-semibold tracking-widest uppercase mb-1">Вместимость</p>
              <p className="text-4xl font-bold text-stone-800" style={{ fontFamily: "'Cormorant Garamond', serif" }}>300</p>
              <p className="text-stone-600 text-sm">мест</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-stone-800 relative overflow-hidden">
      <div className="absolute inset-0 pattern-overlay opacity-10" />
      <div className="container relative z-10">
        <AnimatedSection>
          <SectionTitle subtitle="Отзывы" title="Что говорят гости" light />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name + r.date}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="bg-stone-900/70 backdrop-blur-sm border border-stone-700 rounded-2xl p-6 hover:border-amber-600/50 transition-colors duration-300"
            >
              {/* Header */}
              <div className="flex items-start gap-3 mb-4">
                <div className={`${r.color} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {r.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{r.name}</p>
                  <p className="text-stone-400 text-xs">{r.date}</p>
                </div>
              </div>

              <StarRating />

              <p className="text-stone-300 text-sm leading-relaxed mt-3">{r.text}</p>

              {r.badge && (
                <div className="mt-3 flex items-center gap-1.5">
                  <span className="text-green-400 text-xs">✓</span>
                  <span className="text-green-400 text-xs">{r.badge}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Official response example */}
        <AnimatedSection className="mt-10">
          <div className="bg-amber-600/20 border border-amber-600/40 rounded-2xl p-6 max-w-2xl mx-auto text-center">
            <p className="text-amber-400 text-sm font-semibold mb-2">💬 Официальный ответ кафе «Халва»</p>
            <p className="text-stone-300 text-sm italic leading-relaxed">
              «Благодарим вас за тёплые слова! Мы рады, что вам понравилось. Будем и дальше вас радовать вкусной едой и тёплой атмосферой. Ждём вас снова! 🤝»
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* Diagonal bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 md:h-16 fill-[oklch(0.98_0.015_75)]">
          <path d="M0,60 L1440,0 L1440,60 Z" />
        </svg>
      </div>
    </section>
  );
}

// ─── Info & Services ──────────────────────────────────────────────────────────
function InfoSection() {
  const services = [
    { icon: "🍽️", title: "Шашлычная", desc: "Мясо на углях по традиционным рецептам" },
    { icon: "🌙", title: "Восточная кухня", desc: "Узбекская и восточная кухня" },
    { icon: "✅", title: "Халяльная кухня", desc: "Всё меню сертифицировано халяль" },
    { icon: "💼", title: "Бизнес-ланч", desc: "Комплексные обеды с 12:00 до 16:00" },
    { icon: "🌅", title: "Завтраки", desc: "Сытные завтраки с 09:00 до 13:00" },
    { icon: "📅", title: "Заказ столиков", desc: "Бронирование для компаний и семей" },
    { icon: "📦", title: "Заказ навынос", desc: "Любимые блюда с собой" },
    { icon: "🎊", title: "Банкеты", desc: "Проведение торжеств до 300 гостей" },
  ];

  const payment = ["💳 Оплата картой", "💵 Наличный расчёт"];
  const amenities = ["📶 Wi-Fi для клиентов", "🚻 Туалет"];

  return (
    <section id="info" className="py-20 md:py-28 bg-[oklch(0.98_0.015_75)]">
      <div className="container">
        <AnimatedSection>
          <SectionTitle subtitle="Услуги" title="Всё для вашего комфорта" />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="bg-white border border-amber-100 rounded-xl p-5 hover:border-amber-300 hover:shadow-md transition-all duration-300 group"
            >
              <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform duration-200">{s.icon}</span>
              <h4 className="font-semibold text-stone-800 mb-1 text-sm">{s.title}</h4>
              <p className="text-stone-500 text-xs leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Payment & Amenities */}
        <AnimatedSection>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <h3 className="font-semibold text-stone-800 mb-4 flex items-center gap-2">
                <span className="text-amber-600">💳</span> Способы оплаты
              </h3>
              <div className="flex flex-wrap gap-3">
                {payment.map((p) => (
                  <span key={p} className="bg-amber-50 border border-amber-200 text-stone-700 text-sm px-4 py-2 rounded-lg">
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white border border-amber-100 rounded-2xl p-6">
              <h3 className="font-semibold text-stone-800 mb-4 flex items-center gap-2">
                <span className="text-amber-600">✨</span> Удобства
              </h3>
              <div className="flex flex-wrap gap-3">
                {amenities.map((a) => (
                  <span key={a} className="bg-amber-50 border border-amber-200 text-stone-700 text-sm px-4 py-2 rounded-lg">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Contact / CTA ────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-stone-900 relative overflow-hidden">
      <div className="absolute inset-0 pattern-overlay opacity-20" />

      {/* Decorative background image */}
      <div className="absolute inset-0 opacity-10">
        <img src={IMG_HERO} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container relative z-10">
        <AnimatedSection>
          <SectionTitle subtitle="Контакты" title="Приходите в гости" light />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Location */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="bg-stone-800/80 backdrop-blur-sm border border-stone-700 rounded-2xl p-6 text-center hover:border-amber-600/50 transition-colors duration-300"
          >
            <div className="text-4xl mb-3">📍</div>
            <h4 className="text-white font-semibold mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Адрес
            </h4>
            <p className="text-stone-400 text-sm leading-relaxed">
              Найдите нас на Яндекс Картах — кафе «Халва»
            </p>
            <a
              href="https://yandex.ru/maps/?text=Халва+кафе"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-amber-400 hover:text-amber-300 text-sm underline underline-offset-4"
            >
              Открыть карту →
            </a>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="bg-stone-800/80 backdrop-blur-sm border border-stone-700 rounded-2xl p-6 text-center hover:border-amber-600/50 transition-colors duration-300"
          >
            <div className="text-4xl mb-3">🕐</div>
            <h4 className="text-white font-semibold mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Часы работы
            </h4>
            <div className="text-stone-400 text-sm space-y-1">
              <p>Завтрак: <span className="text-amber-400">09:00 – 13:00</span></p>
              <p>Ланч: <span className="text-amber-400">12:00 – 16:00</span></p>
              <p className="text-stone-500 text-xs mt-2">Ежедневно</p>
            </div>
          </motion.div>

          {/* Booking */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={2}
            className="bg-amber-600/20 backdrop-blur-sm border border-amber-600/50 rounded-2xl p-6 text-center hover:border-amber-500 transition-colors duration-300"
          >
            <div className="text-4xl mb-3">📞</div>
            <h4 className="text-white font-semibold mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Бронирование
            </h4>
            <p className="text-stone-300 text-sm mb-4">
              Забронируйте стол или закажите банкет
            </p>
            <a
              href="tel:+7"
              className="inline-block bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors duration-200"
            >
              Позвонить
            </a>
          </motion.div>
        </div>

        {/* Tags */}
        <AnimatedSection className="mt-12 text-center">
          <div className="flex flex-wrap justify-center gap-2">
            {["Доставка еды", "Кафе", "Шашлычная", "Восточная кухня", "Халяльная кухня", "Бизнес-ланч", "Завтраки"].map((tag) => (
              <span
                key={tag}
                className="bg-stone-800 border border-stone-600 text-stone-300 text-xs px-3 py-1.5 rounded-full hover:border-amber-600/50 hover:text-amber-300 transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-stone-950 py-10 border-t border-stone-800">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌙</span>
          <span
            className="text-xl font-bold text-amber-400"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Халва
          </span>
          <span className="text-stone-500 text-sm ml-1">— Кафе-Чайхана</span>
        </div>

        <p className="text-stone-500 text-xs text-center">
          Халяльная кухня · Шашлык · Плов · Манты · Лагман · Средний чек 550 ₽
        </p>

        <div className="flex items-center gap-1 text-stone-500 text-xs">
          <span>© 2025 Халва. Все права защищены.</span>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Highlights />
      <Menu />
      <Reviews />
      <InfoSection />
      <Contact />
      <Footer />
    </div>
  );
}
