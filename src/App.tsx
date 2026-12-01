import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Statement } from './components/Statement';
import { StatsRow } from './components/StatsRow';
import { SensoryMatrix } from './components/SensoryMatrix';
import { ImageBand } from './components/ImageBand';
import { EditorialNarrative } from './components/EditorialNarrative';
import { Allocations } from './components/Allocations';
import { EditorialProof } from './components/EditorialProof';
import { PreservationNotes } from './components/PreservationNotes';
import { Footer } from './components/Footer';
import { ReservationDrawer } from './components/ReservationDrawer';
import { ReservationOrder } from './types';

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'edition-trio': 1,
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  };

  const handleUpdateQuantity = (editionId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[editionId] || 0;
      const next = Math.max(0, current + delta);
      return {
        ...prev,
        [editionId]: next,
      };
    });
  };

  const handleSelectCultivarForAllocation = (cultivarId: string) => {
    if (cultivarId === 'nocellara') {
      handleUpdateQuantity('edition-cru', 1);
      showToast('Aggiunta 1× Cru Singolo Annata 2026 (Nocellara) all’allocazione.');
    } else {
      handleUpdateQuantity('edition-duo', 1);
      showToast('Aggiunta 1× La Coppia di Cantina all’allocazione.');
    }
    setIsDrawerOpen(true);
  };

  const handleCompleteReservation = (order: ReservationOrder) => {
    showToast(`Prenotazione #${order.orderId} registrata negli archivi di cantina.`);
  };

  const totalItemsCount = Object.values(quantities).reduce((acc, q) => acc + q, 0);

  const scrollToAllocations = () => {
    const el = document.getElementById('allocazioni');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsDrawerOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffffa] text-[#2a2713] flex flex-col antialiased selection:bg-[#ded1c1]">
      {/* 1. Barra di Navigazione Superiore */}
      <Header
        onOpenAllocation={() => setIsDrawerOpen(true)}
        totalItemsCount={totalItemsCount}
      />

      <main className="flex-1 w-full">
        {/* 2. Hero a tutto campo (~55vh) con gradiente sabbia e titolo in corsivo */}
        <Hero onReserveClick={scrollToAllocations} />

        {/* 3. Sezione Enunciato di Tenuta in colonna stretta */}
        <Statement />

        {/* 4. Griglia Indicatori a 4 colonne con filetti sottili 1px */}
        <StatsRow />

        {/* 5. Componente Interattivo Firma: Almanacco di Frantoio e Matrice Organolettica */}
        <SensoryMatrix
          onSelectCultivarForAllocation={handleSelectCultivarForAllocation}
        />

        {/* 6. Fascia Paesaggistica a tutto campo con sfondo color sabbia #ded1c1 */}
        <ImageBand />

        {/* 7. Narrativa Editoriale Asimmetrica con Capolettera e Analisi di Laboratorio */}
        <EditorialNarrative />

        {/* 8. Edizioni di Cantina e Selezione Allocazioni con Prezzi in CHF */}
        <Allocations
          quantities={quantities}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenCheckout={() => setIsDrawerOpen(true)}
        />

        {/* 9. Riconoscimenti Gastronomici e Citazioni Attribuite */}
        <EditorialProof />

        {/* 10. Note del Sommelier e Guida alla Conservazione */}
        <PreservationNotes />
      </main>

      {/* 11. Piè di Pagina Editoriale con Provenienza Ticinese */}
      <Footer />

      {/* Pannello Laterale Scorrevole di Prenotazione e Certificato d'Allocazione */}
      <ReservationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        quantities={quantities}
        onUpdateQuantity={handleUpdateQuantity}
        onCompleteReservation={handleCompleteReservation}
      />

      {/* Notifica di cantina sobria */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-[10px] bg-[#2a2713] text-[#fffffa] text-[13.5px] font-sans shadow-lg flex items-center gap-3 transition-all duration-300 border border-[#ded1c1]/20 animate-fadeIn"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8734A]" />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-[#ded1c1] hover:text-white ml-2 text-[14px] cursor-pointer"
            aria-label="Chiudi notifica"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
