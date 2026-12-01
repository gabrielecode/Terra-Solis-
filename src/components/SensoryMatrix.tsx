import React, { useState } from 'react';
import { CULTIVARS } from '../data/estateData';

interface SensoryMatrixProps {
  onSelectCultivarForAllocation: (cultivarId: string) => void;
}

export const SensoryMatrix: React.FC<SensoryMatrixProps> = ({ onSelectCultivarForAllocation }) => {
  const [selectedId, setSelectedId] = useState<string>('nocellara');
  const activeCultivar = CULTIVARS.find((c) => c.id === selectedId) || CULTIVARS[0];

  return (
    <section id="varieta" className="w-full bg-[#fffffa] py-14 sm:py-20 border-t border-[#ded1c1]/40">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Intestazione sezione in corsivo con grazie */}
        <div className="text-center mb-8">
          <span className="text-[11.5px] uppercase tracking-[0.2em] font-sans text-[#706441] block mb-2">
            L’ALMANACCO DEL RACCOLTO
          </span>
          <h2 className="font-editorial text-[26px] sm:text-[32px] text-[#2a2713] leading-snug">
            Analisi di frantoio attraverso tre varietà storiche.
          </h2>
        </div>

        {/* Livello di movimento d'ambiente */}
        <div className="relative rounded-[10px] border border-[#ded1c1] bg-[#ded1c1]/20 p-5 sm:p-6 transition-all duration-500 overflow-hidden">
          <div
            className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#ded1c1]/40 blur-2xl pointer-events-none animate-pulse"
            style={{ animationDuration: '6s' }}
          />

          {/* Selettore Interattivo delle Cultivar */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#ded1c1]/50 rounded-[8px] mb-6">
            {CULTIVARS.map((cultivar) => {
              const isActive = cultivar.id === selectedId;
              return (
                <button
                  key={cultivar.id}
                  onClick={() => setSelectedId(cultivar.id)}
                  className={`py-2.5 px-3 text-[12px] sm:text-[13px] font-sans uppercase tracking-wider rounded-[6px] transition-all duration-300 text-center whitespace-nowrap truncate cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#2a2713] font-medium shadow-xs'
                      : 'text-[#706441] hover:text-[#2a2713]'
                  }`}
                >
                  <span className="flex items-center justify-center gap-1">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E8734A] shrink-0" />
                    )}
                    <span className="truncate">{cultivar.name.split(' ')[0]}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Livello di movimento primario: Scheda Cultivar Attiva */}
          <div className="space-y-5">
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-1.5">
                <h3 className="font-editorial text-[24px] sm:text-[28px] text-[#2a2713]">
                  {activeCultivar.name}
                </h3>
                <span className="text-[11.5px] font-sans text-[#706441] tracking-wider uppercase whitespace-nowrap">
                  {activeCultivar.elevation}
                </span>
              </div>
              <p className="text-[14px] sm:text-[15px] font-sans text-[#706441] leading-relaxed">
                {activeCultivar.tagline}
              </p>
            </div>

            {/* Barre di Analisi Organolettica */}
            <div className="space-y-3 pt-1">
              <div className="flex justify-between text-[11.5px] uppercase tracking-wider font-sans text-[#706441]">
                <span>Profilo Sensoriale</span>
                <span className="text-[#6b6b5e]">INDICE ORGANOLETTICO</span>
              </div>

              {[
                { label: 'Fruttato verde', value: activeCultivar.profile.fruitiness },
                { label: 'Amaro vegetale', value: activeCultivar.profile.bitterness },
                { label: 'Piccantezza (Chiusura in gola)', value: activeCultivar.profile.pungency },
                { label: 'Mineralità di roccia', value: activeCultivar.profile.minerality },
              ].map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="flex justify-between text-[13px] font-sans text-[#2a2713]">
                    <span className="text-[#706441]">{metric.label}</span>
                    <span className="tabular-nums font-medium">{metric.value}%</span>
                  </div>
                  <div className="w-full h-[3px] bg-[#ded1c1]/60 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#706441] rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${metric.value}%`,
                        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Livello secondario: Dati di Laboratorio */}
            <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-[#ded1c1]/80">
              <div className="p-3 bg-white/70 rounded-[6px]">
                <span className="block text-[11px] uppercase tracking-wider text-[#706441] font-sans">
                  Polifenoli
                </span>
                <span className="text-[17px] sm:text-[18px] font-sans font-medium text-[#2a2713] tabular-nums">
                  {activeCultivar.polyphenols} <span className="text-[12px] text-[#706441]">mg/kg</span>
                </span>
              </div>
              <div className="p-3 bg-white/70 rounded-[6px]">
                <span className="block text-[11px] uppercase tracking-wider text-[#706441] font-sans">
                  Acidità Libera
                </span>
                <span className="text-[17px] sm:text-[18px] font-sans font-medium text-[#2a2713] tabular-nums">
                  {activeCultivar.oleicAcidity}
                </span>
              </div>
              <div className="p-3 bg-white/70 rounded-[6px]">
                <span className="block text-[11px] uppercase tracking-wider text-[#706441] font-sans">
                  Temp. Frantoio
                </span>
                <span className="text-[17px] sm:text-[18px] font-sans font-medium text-[#2a2713] tabular-nums">
                  {activeCultivar.pressTemp}
                </span>
              </div>
            </div>

            {/* Note Aromatiche (Disciplina zero pillole) */}
            <div className="pt-1">
              <span className="text-[11.5px] uppercase tracking-[0.14em] font-sans text-[#706441] block mb-1.5 font-medium">
                ACCENTI GUSTATIVI PRINCIPALI
              </span>
              <div className="text-[14px] font-sans text-[#2a2713] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {activeCultivar.flavorNotes.map((note, index) => (
                  <React.Fragment key={note}>
                    <span>{note}</span>
                    {index < activeCultivar.flavorNotes.length - 1 && (
                      <span className="text-[#ac947b]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Abbinamento Gastronomico */}
            <div className="pt-2.5 text-[14px] font-sans text-[#706441] leading-relaxed border-t border-[#ded1c1]/80">
              <span className="text-[#2a2713] font-medium">Abbinamento consigliato: </span>
              {activeCultivar.recommendedPairing}
            </div>

            {/* Bottone d'azione diretta */}
            <div className="pt-2">
              <button
                onClick={() => onSelectCultivarForAllocation(activeCultivar.id)}
                className="w-full h-[48px] rounded-[10px] bg-white border border-[#ded1c1] text-[#2a2713] text-[12px] uppercase tracking-widest font-sans font-medium flex items-center justify-center gap-2 hover:bg-[#ded1c1] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <span>Seleziona per l’Allocazione di Cantina</span>
                <span className="text-[14px]">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
