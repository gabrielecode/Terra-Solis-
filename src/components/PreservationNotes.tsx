import React, { useState } from 'react';

interface FAQItem {
  id: string;
  number: string;
  title: string;
  content: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'non-filtrato',
    number: '01',
    title: 'Perché imbottigliamo rigorosamente non filtrato',
    content:
      'I filtri industriali a pannelli privano l’olio delle particelle microscopiche di polpa viva che custodiscono le concentrazioni più elevate di vitamina E e biofenoli. Nelle nostre bottiglie non filtrate, una velatura naturale decanta dolcemente sul fondo nel corso dei mesi. Capovolgete lentamente la bottiglia due volte prima dell’uso per ravvivare la sospensione di clorofilla.',
  },
  {
    id: 'temperatura',
    number: '02',
    title: 'Temperatura ideale di cantina ed esposizione alla luce',
    content:
      'Conservare al riparo dalla luce tra i 14°C e i 18°C, lontano da fornelli, forni e fonti di calore. Il nostro vetro ambrato scuro scherma il 99.4% delle radiazioni ultraviolette, ma le temperature elevate di una cucina riscaldata accelerano l’invecchiamento dell’acido oleico.',
  },
  {
    id: 'polifenoli',
    number: '03',
    title: 'Il ciclo vitale dei polifenoli nel tempo',
    content:
      'I polifenoli vivi si riducono fisiologicamente di circa il 18% ogni sei mesi una volta aperta la bottiglia. Suggeriamo di consumare ogni formato da 500ml entro sessanta giorni dalla rottura del sigillo in ceralacca per beneficiare dell’integrità antiossidante e della tipica nota pepata.',
  },
  {
    id: 'spedizione',
    number: '04',
    title: 'Spedizione e consegna rapida in Svizzera',
    content:
      'Le allocazioni vengono allestite direttamente in tenuta in Ticino. Le bottiglie sono adagiate in lana di legno naturale e custodite in casse termoprotette, garantendo l’assoluta protezione da vibrazioni e sbalzi di temperatura fino alla consegna a domicilio.',
  },
];

export const PreservationNotes: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('non-filtrato');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-[#ded1c1]/20 py-16 sm:py-20 border-t border-[#ded1c1]">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-8">
          <span className="text-[11.5px] uppercase tracking-[0.2em] font-sans text-[#706441] block mb-2 font-medium">
            PROTOCOLLO DI CONSERVAZIONE DI CANTINA
          </span>
          <h2 className="font-editorial text-[26px] sm:text-[32px] text-[#2a2713] leading-snug">
            Cura dell’olio vivo e note del sommelier.
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-[10px] border border-[#ded1c1] bg-[#fffffa] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#ded1c1]/20 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-[12.5px] font-mono text-[#706441]">{faq.number}</span>
                    <span className="text-[15px] sm:text-[16px] font-sans font-medium text-[#2a2713]">
                      {faq.title}
                    </span>
                  </div>
                  <span className="text-[16px] text-[#706441] shrink-0 font-light">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-[14.5px] sm:text-[15px] font-sans text-[#706441] leading-[1.7] border-t border-[#ded1c1]/50">
                    <p className="pl-7">{faq.content}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
