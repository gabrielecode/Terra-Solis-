import React from 'react';

interface HeaderProps {
  onOpenAllocation: () => void;
  totalItemsCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAllocation, totalItemsCount }) => {
  return (
    <header className="sticky top-0 z-40 w-full h-[60px] bg-[#fffffa]/95 backdrop-blur-xs border-b border-[#ded1c1]/50 transition-colors">
      <div className="w-full max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Marchio di tenuta a sinistra */}
        <a
          href="#"
          className="text-[12px] font-sans font-medium uppercase tracking-[0.2em] text-[#2a2713] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          TERRA SOLIS
        </a>

        {/* Zone 2: 4 voci di navigazione su una riga */}
        <nav className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-wider font-sans text-[#706441]">
          <a
            href="#raccolta"
            className="whitespace-nowrap shrink-0 hover:text-[#2a2713] transition-colors relative group py-1"
          >
            La Raccolta
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#2a2713] transition-all duration-300 group-hover:w-full" />
          </a>
          <a
            href="#varieta"
            className="whitespace-nowrap shrink-0 hover:text-[#2a2713] transition-colors relative group py-1"
          >
            Monocultivar
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#2a2713] transition-all duration-300 group-hover:w-full" />
          </a>
          <a
            href="#estrazione"
            className="whitespace-nowrap shrink-0 hover:text-[#2a2713] transition-colors relative group py-1"
          >
            L’Estrazione
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#2a2713] transition-all duration-300 group-hover:w-full" />
          </a>
          <a
            href="#allocazioni"
            className="whitespace-nowrap shrink-0 hover:text-[#2a2713] transition-colors relative group py-1"
          >
            Allocazioni di Cantina
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#2a2713] transition-all duration-300 group-hover:w-full" />
          </a>
        </nav>

        {/* Zone 3: Azione primaria singola a destra */}
        <div className="flex items-center shrink-0">
          <button
            onClick={onOpenAllocation}
            aria-label="Apri la prenotazione dell'allocazione di cantina"
            className="h-[40px] px-4 rounded-[10px] bg-white border border-[#ded1c1] text-[#2a2713] text-[10.5px] uppercase tracking-widest font-sans font-medium flex items-center gap-2 hover:bg-[#ded1c1]/40 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Riserva di Cantina</span>
            {totalItemsCount > 0 ? (
              <span className="w-5 h-5 rounded-full bg-[#E8734A] text-white text-[10px] flex items-center justify-center font-medium tabular-nums">
                {totalItemsCount}
              </span>
            ) : (
              <span className="text-[12px] leading-none text-[#706441]">→</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
