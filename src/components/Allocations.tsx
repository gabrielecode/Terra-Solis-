import React, { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITIONS } from '../data/estateData';
import { AllocationEdition } from '../types';

const CAROUSEL_SLIDES = [
  {
    src: '/src/assets/images/estate_bottle_minimal_1796033192279.jpg',
    alt: 'Bottiglia d’olio extravergine di tenuta con etichetta in carta materica posata su blocco di travertino',
    title: 'Cru Singolo Annata 2026',
    caption: 'Vetro scuro anti-UV su travertino',
  },
  {
    src: '/src/assets/images/bottle_duo_cellar_1796111740643.jpg',
    alt: 'Coppia di bottiglie in vetro ambrato da 500 ml con etichetta in carta cotone su pietra chiara',
    title: 'La Coppia di Cantina',
    caption: 'Due monocultivar complementari',
  },
  {
    src: '/src/assets/images/bottle_trio_crate_1796111738732.jpg',
    alt: 'Cofanetto artigianale in legno chiaro con tre bottiglie numerate adagiate in lana di legno',
    title: 'Il Trittico di Raccolta',
    caption: 'Cassetta in legno con sigillo',
  },
  {
    src: '/src/assets/images/bottle_wax_seal_1796111739169.jpg',
    alt: 'Dettaglio del collo della bottiglia sigillato a mano con cera d’api naturale e ceralacca',
    title: 'Sigillatura artigianale',
    caption: 'Cera d’api e collarino numerato',
  },
  {
    src: '/src/assets/images/bottle_tasting_table_1796111740510.jpg',
    alt: 'Bottiglia di tenuta accanto a una ciotola in gres con olio nuovo verde-oro e pane di segale',
    title: 'Assaggio di frantoio',
    caption: 'Mosto vivo non filtrato a 23.2 °C',
  },
];

interface AllocationsProps {
  quantities: Record<string, number>;
  onUpdateQuantity: (editionId: string, delta: number) => void;
  onOpenCheckout: () => void;
}

export const Allocations: React.FC<AllocationsProps> = ({
  quantities,
  onUpdateQuantity,
  onOpenCheckout,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const totalReservedBottles = Object.values(quantities).reduce((acc, q) => acc + q, 0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 1 : 3
  );
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const update = () => setVisibleCount(mq.matches ? 3 : 1);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const maxIndex = Math.max(0, CAROUSEL_SLIDES.length - visibleCount);
  const safeActiveSlide = Math.min(activeSlide, maxIndex);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNextSlide();
      else handlePrevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section id="allocazioni" className="w-full bg-[#ded1c1]/20 py-16 sm:py-24 border-t border-[#ded1c1]">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Intestazione sezione: fade-in con controllo prefers-reduced-motion */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0.3 : 0.45,
            delay: 0,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="text-center mb-8"
        >
          <span className="text-[11.5px] uppercase tracking-[0.2em] font-sans text-[#706441] block mb-2 font-medium">
            ALLOCAZIONE RACCOLTA 2026
          </span>
          <h2 className="font-editorial text-[26px] sm:text-[32px] leading-[1.3] text-[#2a2713]">
            Edizioni numerate di tenuta dalla spremitura di novembre.
          </h2>
          <p className="font-editorial text-[16px] sm:text-[17px] text-[#706441] mt-2.5">
            Tiratura limitata a 1’840 bottiglie numerate a mano. Consegna protetta in tutta la Svizzera.
          </p>
        </motion.div>

        {/* Carosello a 5 immagini (3 card visibili) delle edizioni di tenuta */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0.3 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.08, // 80ms stagger
            ease: [0.4, 0, 0.2, 1],
          }}
          className="w-full mb-10"
          role="region"
          aria-roledescription="carousel"
          aria-label="Galleria fotografica delle edizioni di tenuta"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handlePrevSlide();
            if (e.key === 'ArrowRight') handleNextSlide();
          }}
        >
          <div
            className="relative"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{
                  transform: `translateX(-${(safeActiveSlide * 100) / visibleCount}%)`,
                  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                {CAROUSEL_SLIDES.map((slide, index) => (
                  <div key={slide.src} className="w-full sm:w-1/3 shrink-0 px-2">
                    <div className="rounded-[10px] overflow-hidden border border-[#ded1c1] bg-[#fffffa] shadow-xs flex flex-col h-full group">
                      <div className="relative aspect-[3/4] overflow-hidden bg-[#ded1c1]">
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-[6px] bg-[#2a2713]/75 text-[#fffffa] text-[11px] font-mono tabular-nums backdrop-blur-xs">
                          0{index + 1} / 0{CAROUSEL_SLIDES.length}
                        </div>
                      </div>
                      <div className="p-4 border-t border-[#ded1c1]/60 bg-[#fffffa]">
                        <h3 className="text-[15px] font-sans font-medium text-[#2a2713] leading-snug">
                          {slide.title}
                        </h3>
                        <p className="font-editorial text-[14px] text-[#706441] mt-0.5">
                          {slide.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Controlli Precedente / Successivo */}
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Immagini precedenti"
              className="absolute left-4 top-[42%] -translate-y-1/2 w-9 h-9 rounded-[8px] bg-[#fffffa]/90 backdrop-blur-xs border border-[#ded1c1] text-[#2a2713] flex items-center justify-center text-[14px] hover:bg-white active:scale-95 transition-all cursor-pointer shadow-xs z-10"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Immagini successive"
              className="absolute right-4 top-[42%] -translate-y-1/2 w-9 h-9 rounded-[8px] bg-[#fffffa]/90 backdrop-blur-xs border border-[#ded1c1] text-[#2a2713] flex items-center justify-center text-[14px] hover:bg-white active:scale-95 transition-all cursor-pointer shadow-xs z-10"
            >
              →
            </button>
          </div>

          {/* Indicatori di scorrimento */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Seleziona posizione carosello">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => {
                const isActive = index === safeActiveSlide;
                return (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Posizione ${index + 1} di ${maxIndex + 1}`}
                    onClick={() => setActiveSlide(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-6 bg-[#706441]' : 'w-1.5 bg-[#ded1c1] hover:bg-[#ac947b]'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-[12px] font-mono text-[#706441] tabular-nums">
              {visibleCount > 1
                ? `0${safeActiveSlide + 1}–0${safeActiveSlide + visibleCount} / 0${CAROUSEL_SLIDES.length}`
                : `0${safeActiveSlide + 1} / 0${CAROUSEL_SLIDES.length}`}
            </span>
          </div>
        </motion.div>

        {/* Schede delle Edizioni con stagger di 80ms tra ciascuna */}
        <div className="space-y-4">
          {EDITIONS.map((edition: AllocationEdition, idx: number) => {
            const count = quantities[edition.id] || 0;
            return (
              <motion.div
                key={edition.id}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 0.45,
                  delay: shouldReduceMotion ? 0 : 0.16 + idx * 0.08,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className={`p-5 rounded-[10px] border transition-all duration-300 bg-[#fffffa] ${
                  count > 0 ? 'border-[#706441] ring-1 ring-[#706441]/30' : 'border-[#ded1c1]'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div>
                    <h3 className="font-sans font-medium text-[17px] sm:text-[18px] text-[#2a2713] leading-snug">
                      {edition.name}
                    </h3>
                    <div className="text-[13px] font-sans text-[#706441] flex items-center gap-2 mt-1">
                      <span>{edition.volume}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[12px]">{edition.lotNumber}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[19px] sm:text-[20px] font-sans font-medium text-[#2a2713] tabular-nums">
                      CHF {edition.price}
                    </span>
                    <span className="block text-[11.5px] uppercase font-sans text-[#6b6b5e]">
                      {edition.bottlesRemaining} bottiglie rimaste
                    </span>
                  </div>
                </div>

                <p className="text-[14.5px] sm:text-[15px] font-sans text-[#706441] leading-relaxed mb-4">
                  {edition.description}
                </p>

                {/* Pulsanti Quantità */}
                <div className="flex items-center justify-between pt-3.5 border-t border-[#ded1c1]/60">
                  <div className="flex items-center border border-[#ded1c1] rounded-[8px] bg-white overflow-hidden">
                    <button
                      onClick={() => onUpdateQuantity(edition.id, -1)}
                      disabled={count === 0}
                      aria-label={`Riduci allocazione per ${edition.name}`}
                      className="w-10 h-9 flex items-center justify-center text-[#706441] hover:bg-[#ded1c1]/30 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-[16px] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-10 h-9 flex items-center justify-center text-[14px] font-medium text-[#2a2713] tabular-nums">
                      {count}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(edition.id, 1)}
                      aria-label={`Aumenta allocazione per ${edition.name}`}
                      className="w-10 h-9 flex items-center justify-center text-[#706441] hover:bg-[#ded1c1]/30 transition-colors text-[16px] cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <span className="text-[13px] font-sans text-[#706441]">
                    {count > 0 ? (
                      <span className="text-[#2a2713] font-medium">
                        CHF {count * edition.price} subtotale
                      </span>
                    ) : (
                      'Nessuna riservata'
                    )}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Blocco d'Azione Primario */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0.3 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.16 + EDITIONS.length * 0.08,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="mt-8 pt-6 border-t border-[#ded1c1]"
        >
          {totalReservedBottles > 0 ? (
            /* Bottone secondario corallo #E8734A usato una sola volta qui per la conferma allocazione */
            <button
              onClick={onOpenCheckout}
              className="w-full h-[48px] rounded-[10px] bg-[#E8734A] text-white text-[12px] uppercase tracking-widest font-sans font-medium flex items-center justify-center gap-2 hover:bg-[#d6653d] active:scale-[0.98] transition-all duration-200 shadow-xs cursor-pointer"
            >
              <span>Verifica Allocazione ({totalReservedBottles} selezionate)</span>
              <span className="text-[14px]">→</span>
            </button>
          ) : (
            <button
              onClick={() => onUpdateQuantity('edition-trio', 1)}
              className="w-full h-[48px] rounded-[10px] bg-white border border-[#ded1c1] text-[#2a2713] text-[12px] uppercase tracking-widest font-sans font-medium flex items-center justify-center gap-2 hover:bg-[#ded1c1] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <span>Seleziona Il Trittico di Raccolta</span>
              <span className="text-[14px]">→</span>
            </button>
          )}

          <p className="text-[13px] font-sans text-[#6b6b5e] text-center mt-3.5">
            Garanzia di conservazione: le bottiglie sono spedite con imballaggi protetti contro gli sbalzi termici.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
