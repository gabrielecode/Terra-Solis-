import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITIONS } from '../data/estateData';
import { AllocationEdition } from '../types';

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

  return (
    <section id="allocazioni" className="w-full bg-[#ded1c1]/20 py-16 sm:py-24 border-t border-[#ded1c1]">
      <div className="max-w-[500px] mx-auto px-5 sm:px-6">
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
          <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-[#706441] block mb-2 font-medium">
            ALLOCAZIONE RACCOLTA 2026
          </span>
          <h2 className="font-editorial text-[24px] sm:text-[26px] leading-[1.3] text-[#2a2713]">
            Edizioni numerate di tenuta dalla spremitura di novembre.
          </h2>
          <p className="font-editorial text-[14px] text-[#706441] mt-2">
            Tiratura limitata a 1’840 bottiglie numerate a mano. Consegna protetta in tutta la Svizzera.
          </p>
        </motion.div>

        {/* Fotografia della bottiglia su travertino */}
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
          className="relative aspect-[3/4] max-w-[340px] mx-auto rounded-[10px] overflow-hidden border border-[#ded1c1] bg-[#ded1c1] mb-10 shadow-xs"
        >
          <img
            src="/src/assets/images/estate_bottle_minimal_1796033192279.jpg"
            alt="Bottiglia d'olio extravergine di tenuta con etichetta in carta materica posata su blocco di travertino"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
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
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-sans font-medium text-[15px] text-[#2a2713] leading-snug">
                      {edition.name}
                    </h3>
                    <div className="text-[11px] font-sans text-[#706441] flex items-center gap-2 mt-0.5">
                      <span>{edition.volume}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[10px]">{edition.lotNumber}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[17px] font-sans font-medium text-[#2a2713] tabular-nums">
                      CHF {edition.price}
                    </span>
                    <span className="block text-[9.5px] uppercase font-sans text-[#888888]">
                      {edition.bottlesRemaining} bottiglie rimaste
                    </span>
                  </div>
                </div>

                <p className="text-[12.5px] font-sans text-[#706441] leading-relaxed mb-4">
                  {edition.description}
                </p>

                {/* Pulsanti Quantità */}
                <div className="flex items-center justify-between pt-3 border-t border-[#ded1c1]/60">
                  <div className="flex items-center border border-[#ded1c1] rounded-[8px] bg-white overflow-hidden">
                    <button
                      onClick={() => onUpdateQuantity(edition.id, -1)}
                      disabled={count === 0}
                      aria-label={`Riduci allocazione per ${edition.name}`}
                      className="w-9 h-8 flex items-center justify-center text-[#706441] hover:bg-[#ded1c1]/30 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-[14px] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-9 h-8 flex items-center justify-center text-[12px] font-medium text-[#2a2713] tabular-nums">
                      {count}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(edition.id, 1)}
                      aria-label={`Aumenta allocazione per ${edition.name}`}
                      className="w-9 h-8 flex items-center justify-center text-[#706441] hover:bg-[#ded1c1]/30 transition-colors text-[14px] cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <span className="text-[11px] font-sans text-[#706441]">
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
              className="w-full h-[44px] rounded-[10px] bg-[#E8734A] text-white text-[11px] uppercase tracking-widest font-sans font-medium flex items-center justify-center gap-2 hover:bg-[#d6653d] active:scale-[0.98] transition-all duration-200 shadow-xs cursor-pointer"
            >
              <span>Verifica Allocazione ({totalReservedBottles} selezionate)</span>
              <span className="text-[12px]">→</span>
            </button>
          ) : (
            <button
              onClick={() => onUpdateQuantity('edition-trio', 1)}
              className="w-full h-[44px] rounded-[10px] bg-white border border-[#ded1c1] text-[#2a2713] text-[11px] uppercase tracking-widest font-sans font-medium flex items-center justify-center gap-2 hover:bg-[#ded1c1] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <span>Seleziona Il Trittico di Raccolta</span>
              <span className="text-[12px]">→</span>
            </button>
          )}

          <p className="text-[11px] font-sans text-[#888888] text-center mt-3">
            Garanzia di conservazione: le bottiglie sono spedite con imballaggi protetti contro gli sbalzi termici.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
