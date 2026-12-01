import React from 'react';
import { TESTIMONIALS } from '../data/estateData';

export const EditorialProof: React.FC = () => {
  return (
    <section className="w-full bg-[#fffffa] py-16 sm:py-24 border-t border-[#ded1c1]/40">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Occhiello */}
        <span className="text-[11.5px] uppercase tracking-[0.2em] font-sans text-[#706441] block text-center mb-3">
          ACCREDITAMENTO DI CANTINA E RICONOSCIMENTI
        </span>

        {/* Titolo di sezione in corsivo con grazie */}
        <h2 className="font-editorial text-[26px] sm:text-[32px] text-[#2a2713] text-center mb-10 leading-snug">
          Note dai maestri d’olio e dalla ristorazione gastronomica.
        </h2>

        {/* Citazioni attribuite */}
        <div className="space-y-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={t.author} className="relative">
              {idx > 0 && <div className="w-full h-[1px] bg-[#ded1c1]/70 mb-8" />}

              <blockquote className="font-editorial text-[19px] sm:text-[22px] text-[#2a2713] leading-[1.45] mb-3.5">
                «{t.quote}»
              </blockquote>

              <div className="text-[13px] font-sans text-[#706441]">
                <span className="font-medium text-[#2a2713]">{t.author}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#ac947b]">
                  ·
                </span>
                <span>{t.role}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#ac947b]">
                  ·
                </span>
                <span className="text-[#6b6b5e]">{t.organization}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
