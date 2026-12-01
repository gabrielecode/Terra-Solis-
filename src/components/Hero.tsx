import React from 'react';

interface HeroProps {
  onReserveClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onReserveClick }) => {
  return (
    <section className="relative w-full h-[55vh] min-h-[420px] max-h-[560px] overflow-hidden bg-[#ded1c1]">
      {/* Fotografia a tutto campo da bordo a bordo */}
      <img
        src="/src/assets/images/hero_olive_orchard_mist_1796033190535.jpg"
        alt="Antico oliveto affacciato sul lago avvolto dalla foschia del mattino e illuminato dall'alba dorata"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01] transition-transform duration-1000 ease-out"
      />

      {/* Sfumatura morbida color sabbia che dissolve l'intestazione nell'immagine */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(222, 209, 193, 0.85) 0%, rgba(222, 209, 193, 0.45) 35%, rgba(42, 39, 19, 0.25) 100%)',
        }}
      />

      {/* Blocco centrale */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-5 sm:px-8">
        <div className="w-full max-w-[1200px] mx-auto text-center flex flex-col items-center">
          {/* Titolo in corsivo con grazie */}
          <h1 className="font-editorial text-[26px] sm:text-[32px] md:text-[36px] leading-[1.25] text-[#2a2713] mb-6 drop-shadow-xs">
            Prima spremitura a freddo della raccolta di novembre, non filtrata e viva.
          </h1>

          {/* Bottone a pillola primario: fondo bianco, testo oliva scuro, raggio 10px, altezza 44px */}
          <button
            onClick={onReserveClick}
            className="group h-[44px] px-5 rounded-[10px] bg-white border border-[#ded1c1] text-[#2a2713] text-[11px] uppercase tracking-widest font-sans font-medium flex items-center justify-center gap-1.5 transition-all duration-200 hover:bg-[#ded1c1] active:scale-[0.97] cursor-pointer"
          >
            <span>Riserva la Raccolta 2026</span>
            <span
              aria-hidden="true"
              className="text-[12px] leading-none transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
