import React from 'react';

export const ImageBand: React.FC = () => {
  return (
    <section id="raccolta" className="w-full bg-[#ded1c1] py-16 sm:py-20">
      {/* Breve riga d'introduzione in corsivo con grazie */}
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 text-center mb-8 sm:mb-10">
        <p className="font-editorial text-[21px] sm:text-[25px] leading-[1.35] text-[#2a2713]">
          Terrazzamenti in pietra affacciati sul lago e protetti dai venti alpini, dove il microclima mite rallenta la maturazione autunnale.
        </p>
        <span className="text-[11.5px] uppercase tracking-[0.2em] font-sans text-[#706441] mt-3.5 block">
          COLLINA D’ORO & RIVE DEL CERESIO · TICINO · SVIZZERA
        </span>
      </div>

      {/* Fotografia a tutto campo da bordo a bordo, senza angoli arrotondati */}
      <div className="relative w-full aspect-[16/9] max-h-[560px] overflow-hidden">
        <img
          src="/src/assets/images/fullbleed_harvest_landscape_1796033191631.jpg"
          alt="Terrazzamenti di olivi sul lago nell'ora dorata con muretti a secco in pietra calcarea"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-[#2a2713]/5 pointer-events-none" />
      </div>

      {/* Didascalia sottostante */}
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 text-center mt-6">
        <p className="font-editorial text-[16px] sm:text-[17px] text-[#706441] leading-relaxed">
          Gli oliveti secolari affondano le radici nel calcare morenico, traendo nutrimento idrico esclusivamente dalle falde profonde e dalle brezze alpine.
        </p>
      </div>
    </section>
  );
};
