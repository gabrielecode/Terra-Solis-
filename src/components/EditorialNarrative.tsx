import React from 'react';

export const EditorialNarrative: React.FC = () => {
  return (
    <section id="estrazione" className="w-full bg-[#fffffa] py-16 sm:py-24 border-t border-[#ded1c1]/40">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Occhiello editoriale */}
        <span className="text-[11.5px] uppercase tracking-[0.2em] font-sans text-[#706441] block text-center mb-3">
          PROTOCOLLO DI ESTRAZIONE A FREDDO
        </span>

        {/* Titolo di sezione in corsivo con grazie */}
        <h2 className="font-editorial text-[26px] sm:text-[32px] leading-[1.3] text-[#2a2713] text-center mb-8">
          Arrestare l’ossidazione entro duecentoquaranta minuti.
        </h2>

        {/* Fotografia macro inserita nel testo (rapporto 4:3) */}
        <div className="relative aspect-[4/3] max-w-[560px] mx-auto rounded-[10px] overflow-hidden border border-[#ded1c1]/80 mb-6 bg-[#ded1c1]">
          <img
            src="/src/assets/images/olive_oil_pour_cruet_1796033192626.jpg"
            alt="Colata di olio extravergine dorato-smeraldo estratto a freddo che scende in una ciotola di terracotta"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>

        {/* Didascalia in corsivo con grazie */}
        <p className="font-editorial text-[15px] text-[#706441] text-center mb-8 leading-relaxed">
          Fig. 1 — Mosto non filtrato che cola a 23.2°C, con torbidità naturale e sospensione intatta di microgocce di clorofilla viva.
        </p>

        {/* Testo editoriale con capolettera */}
        <div className="text-[16px] sm:text-[17px] font-sans leading-[1.75] text-[#2a2713] space-y-5">
          <p>
            <span className="font-editorial text-[44px] leading-none float-left mr-3 mt-1 text-[#2a2713]">
              L
            </span>
            a maggior parte degli oli industriali sosta per quattro o sette giorni in cassoni all’aperto, dove il calore ambientale innesca processi fermentativi che distruggono i fragili polifenoli ed elevano l’acidità. A Terra Solis, ogni drupa raccolta prima di mezzogiorno entra nel decanter sottovuoto prima delle 14:00.
          </p>
          <p className="text-[#706441]">
            Manteniamo l’intera camera di gramolazione sotto atmosfera inerte a 23.2°C. Nessuna aggiunta di acqua durante la separazione centrifuga: separiamo unicamente l’acqua di vegetazione naturalmente custodita nella polpa viva dell’oliva.
          </p>
        </div>

        {/* Filetto sottile di separazione 1px */}
        <div className="w-full h-[1px] bg-[#ded1c1] my-8" />

        {/* Scheda di analisi di laboratorio */}
        <div className="rounded-[10px] border border-[#ded1c1] bg-[#ded1c1]/25 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[11.5px] uppercase tracking-[0.16em] font-sans text-[#706441] font-medium">
              CERTIFICATO D’ANALISI DI LABORATORIO
            </span>
            <span className="text-[11.5px] font-mono text-[#6b6b5e]">LOTTO 2026-A</span>
          </div>

          <div className="space-y-3 text-[14px] font-sans">
            <div className="flex justify-between items-baseline py-1 border-b border-[#ded1c1]/60">
              <span className="text-[#706441]">Acidità Libera Oleica</span>
              <span className="text-[#2a2713] font-medium tabular-nums">
                0.14% <span className="text-[12px] text-[#6b6b5e] font-normal">(Limite svizzero/UE: 0.80%)</span>
              </span>
            </div>
            <div className="flex justify-between items-baseline py-1 border-b border-[#ded1c1]/60">
              <span className="text-[#706441]">Numero di Perossidi</span>
              <span className="text-[#2a2713] font-medium tabular-nums">
                3.8 meq O₂/kg <span className="text-[12px] text-[#6b6b5e] font-normal">(Limite: 20.0)</span>
              </span>
            </div>
            <div className="flex justify-between items-baseline py-1 border-b border-[#ded1c1]/60">
              <span className="text-[#706441]">Assorbanza Spettrofotometrica K232</span>
              <span className="text-[#2a2713] font-medium tabular-nums">
                1.42 <span className="text-[12px] text-[#6b6b5e] font-normal">(Limite: 2.50)</span>
              </span>
            </div>
            <div className="flex justify-between items-baseline py-1">
              <span className="text-[#706441]">Metodo di Decantazione</span>
              <span className="text-[#2a2713] font-medium">
                Naturale per caduta, rigorosamente non filtrato
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
