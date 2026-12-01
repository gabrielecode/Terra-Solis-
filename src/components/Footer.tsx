import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#fffffa] py-14 sm:py-20 border-t border-[#ded1c1]">
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 text-center space-y-6">
        {/* Marchio di tenuta ripetuto in piccolo */}
        <div className="flex justify-center">
          <a
            href="#"
            className="text-[14px] font-sans font-medium uppercase tracking-[0.2em] text-[#2a2713] hover:opacity-80 transition-opacity"
          >
            TERRA SOLIS
          </a>
        </div>

        {/* Provenienza e Coordinate della Svizzera Italiana */}
        <p className="text-[13px] font-sans text-[#706441] leading-relaxed">
          Olio extravergine d’oliva di tenuta, estratto a freddo. Raccolto a mano e molito a pietra sui terrazzamenti della Collina d’Oro e del Ceresio, Canton Ticino, Svizzera (45°59'N 8°57'E). Rigorosamente non filtrato e imbottigliato all’origine.
        </p>

        {/* Collegamenti minimi con linea sottile */}
        <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 text-[13px] font-sans text-[#706441]">
          <a href="#raccolta" className="hover:text-[#2a2713] transition-colors underline-offset-4 hover:underline">
            La Raccolta
          </a>
          <span className="text-[#ded1c1]" aria-hidden="true">·</span>
          <a href="#varieta" className="hover:text-[#2a2713] transition-colors underline-offset-4 hover:underline">
            Monocultivar
          </a>
          <span className="text-[#ded1c1]" aria-hidden="true">·</span>
          <a href="#estrazione" className="hover:text-[#2a2713] transition-colors underline-offset-4 hover:underline">
            Protocollo d’Estrazione
          </a>
          <span className="text-[#ded1c1]" aria-hidden="true">·</span>
          <a href="#allocazioni" className="hover:text-[#2a2713] transition-colors underline-offset-4 hover:underline">
            Allocazioni di Cantina
          </a>
        </div>

        {/* Filetto sottile di chiusura */}
        <div className="w-24 h-[1px] bg-[#ded1c1] mx-auto my-4" />

        {/* Copyright sobrio */}
        <p className="text-[11.5px] font-sans text-[#6b6b5e] tracking-wider uppercase">
          © {new Date().getFullYear()} Terra Solis · Tenuta di Cantina Ticinese. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
};
