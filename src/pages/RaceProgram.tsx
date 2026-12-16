import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin } from 'lucide-react';
import Seo from '@/components/Seo';
import { useLang } from '@/i18n/LanguageContext';

export default function RaceProgram() {
  const { lang, t } = useLang();

  return (
    <>
      <Seo
        title={t.program.title + ' Into the dark'}
        description={lang === 'en'
          ? 'Program of the 6-hour race Into the dark on Sunday 13 December 2026 at TT Circuit Assen.'
          : 'Programma van de 6-uurs race Into the dark op zondag 13 december 2026 op het TT Circuit Assen.'}
        path="/programma"
      />

      <section className="relative min-h-screen flex items-center overflow-hidden bg-racing-black">
        <div className="absolute inset-0">
          <img
            src="/images/news/DSC_2239.webp"
            alt=""
            className="w-full h-full object-cover object-center opacity-25"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-racing-black/95 via-racing-black/85 to-racing-black" />
        </div>

        {/* Racing stripes accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-burgundy-800 via-gold-500 to-burgundy-800 z-10" />

        <div className="container-max relative z-10 py-24">
          <div className="mx-auto max-w-3xl">
            <div className="animate-fade-in-up flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-gold-500" />
              <span className="font-display text-gold-500 text-sm uppercase tracking-[0.3em] font-medium">
                {t.program.eyebrow}
              </span>
            </div>

            <h1 className="animate-fade-in-up font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white uppercase leading-tight text-shadow-lg" style={{ animationDelay: '100ms' }}>
              {t.program.title}
              <span className="mt-2 block text-gradient-gold">Into the dark</span>
            </h1>

            <p className="animate-fade-in-up mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-white/70" style={{ animationDelay: '200ms' }}>
              <span className="flex items-center gap-2">
                <Calendar size={16} className="text-gold-500" />
                {t.program.date}
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={16} className="text-gold-500" />
                TT Circuit Assen
              </span>
            </p>

            <div className="animate-fade-in-up mt-12 space-y-3" style={{ animationDelay: '300ms' }}>
              {t.program.items.map((item) => (
                <div
                  key={item.label}
                  className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 rounded-lg border border-white/10 bg-racing-dark/80 p-5 backdrop-blur-sm transition-all duration-300 hover:border-gold-500/40 hover:bg-racing-dark"
                >
                  <span className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-gold-400 sm:w-44 flex-shrink-0">
                    <Clock size={15} className="text-gold-500" />
                    {item.time}
                  </span>
                  <span className="font-display text-lg font-bold uppercase text-white group-hover:text-gold-400 transition-colors">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="animate-fade-in-up mt-12" style={{ animationDelay: '400ms' }}>
              <Link to="/" className="btn-outline inline-flex items-center gap-2">
                <ArrowLeft size={18} />
                {t.common.backToHome}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
