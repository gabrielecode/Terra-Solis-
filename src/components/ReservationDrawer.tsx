import React, { useState } from 'react';
import { EDITIONS } from '../data/estateData';
import { ReservationOrder } from '../types';

interface ReservationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  quantities: Record<string, number>;
  onUpdateQuantity: (editionId: string, delta: number) => void;
  onCompleteReservation: (order: ReservationOrder) => void;
}

export const ReservationDrawer: React.FC<ReservationDrawerProps> = ({
  isOpen,
  onClose,
  quantities,
  onUpdateQuantity,
  onCompleteReservation,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [cityPostal, setCityPostal] = useState('');
  const [includeLinenGiftWrap, setIncludeLinenGiftWrap] = useState(false);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ReservationOrder | null>(null);

  if (!isOpen) return null;

  const reservedItems = EDITIONS.map((edition) => ({
    edition,
    quantity: quantities[edition.id] || 0,
  })).filter((item) => item.quantity > 0);

  const subtotal = reservedItems.reduce(
    (acc, item) => acc + item.edition.price * item.quantity,
    0
  );
  const linenWrapFee = includeLinenGiftWrap ? 12 : 0;
  const shippingFee = subtotal >= 100 ? 0 : 14;
  const totalAmount = subtotal + linenWrapFee + shippingFee;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Inserisci nome e cognome del destinatario.';
    }
    if (!email.trim()) {
      newErrors.email = 'Inserisci un indirizzo email per il tracciamento della spedizione.';
    } else if (!email.includes('@') || !email.includes('.')) {
      newErrors.email = 'Formato email non valido. Esempio: nome@dominio.ch.';
    }
    if (!shippingAddress.trim()) {
      newErrors.shippingAddress = 'Inserisci via e numero civico.';
    }
    if (!cityPostal.trim()) {
      newErrors.cityPostal = 'Inserisci città e NPA (es. 6900 Lugano).';
    }
    if (reservedItems.length === 0) {
      newErrors.items = 'Aggiungi almeno una bottiglia alla tua allocazione prima di procedere.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const order: ReservationOrder = {
      orderId: `TS-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('it-CH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      fullName,
      email,
      shippingAddress,
      cityPostal,
      items: reservedItems,
      totalAmount,
      specialInstructions,
      includeLinenGiftWrap,
    };

    setConfirmedOrder(order);
    onCompleteReservation(order);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#2a2713]/40 backdrop-blur-xs transition-opacity"
    >
      {/* Clic sullo sfondo per chiudere */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Contenitore Pannello Laterale */}
      <div className="relative w-full max-w-[480px] bg-[#fffffa] h-full overflow-y-auto shadow-2xl flex flex-col justify-between border-l border-[#ded1c1]">
        {/* Intestazione */}
        <div className="p-6 border-b border-[#ded1c1] flex items-center justify-between sticky top-0 bg-[#fffffa] z-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] font-sans text-[#706441] block">
              CANTINA DI RACCOLTA
            </span>
            <h2 id="drawer-title" className="font-editorial text-[24px] text-[#2a2713]">
              {confirmedOrder ? 'Prenotazione Confermata' : 'Allocazione di Cantina'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Chiudi il pannello allocazione"
            className="w-8 h-8 rounded-[8px] border border-[#ded1c1] flex items-center justify-center text-[#706441] hover:bg-[#ded1c1]/30 text-[14px] cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Contenuto Principale */}
        <div className="p-6 flex-1 space-y-6">
          {confirmedOrder ? (
            /* Vista Certificato d'Allocazione Confermata */
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-[10px] border border-[#ded1c1] bg-[#ded1c1]/20 space-y-4">
                <div className="flex items-center justify-between border-b border-[#ded1c1] pb-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#706441] block">
                      REGISTRO D’ALLOCAZIONE
                    </span>
                    <span className="font-mono text-[15px] font-medium text-[#2a2713]">
                      #{confirmedOrder.orderId}
                    </span>
                  </div>
                  <span className="text-[12px] font-sans text-[#706441]">
                    {confirmedOrder.date}
                  </span>
                </div>

                <div className="space-y-2 text-[14px] font-sans text-[#2a2713]">
                  <p>
                    <span className="text-[#706441]">Riservato a: </span>
                    <span className="font-medium">{confirmedOrder.fullName}</span>
                  </p>
                  <p>
                    <span className="text-[#706441]">Notifiche di spedizione: </span>
                    <span className="font-mono text-[13px]">{confirmedOrder.email}</span>
                  </p>
                  <p>
                    <span className="text-[#706441]">Destinazione: </span>
                    <span>{confirmedOrder.shippingAddress}, {confirmedOrder.cityPostal}</span>
                  </p>
                </div>

                <div className="border-t border-[#ded1c1] pt-3 space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-[#706441] block">
                    LOTTI ASSEGNATI
                  </span>
                  {confirmedOrder.items.map((item) => (
                    <div key={item.edition.id} className="flex justify-between text-[13.5px] font-sans">
                      <span>{item.quantity}× {item.edition.name}</span>
                      <span className="font-medium tabular-nums">
                        CHF {item.quantity * item.edition.price}
                      </span>
                    </div>
                  ))}
                  {confirmedOrder.includeLinenGiftWrap && (
                    <div className="flex justify-between text-[13.5px] font-sans text-[#706441]">
                      <span>Confezione in lino con sigillo botanico</span>
                      <span>CHF 12</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[16px] font-medium pt-2 border-t border-[#ded1c1]/60 text-[#2a2713]">
                    <span>Totale Impegnato</span>
                    <span>CHF {confirmedOrder.totalAmount}</span>
                  </div>
                </div>
              </div>

              <p className="font-editorial text-[16px] text-[#706441] text-center leading-relaxed">
                La vostra allocazione è registrata nel libro maestro di cantina. La cassa verrà allestita e spedita entro 48 ore dall’imbottigliamento di novembre.
              </p>

              <button
                onClick={() => window.print()}
                className="w-full h-[48px] rounded-[10px] bg-white border border-[#ded1c1] text-[#2a2713] text-[12px] uppercase tracking-widest font-sans font-medium hover:bg-[#ded1c1] transition-all cursor-pointer"
              >
                Stampa Certificato d’Allocazione
              </button>
            </div>
          ) : (
            /* Modulo di Prenotazione */
            <>
              {/* Lista Bottiglie Selezionate */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline text-[12px] uppercase tracking-wider text-[#706441] font-sans">
                  <span>Edizioni Selezionate</span>
                  <span>{reservedItems.length} Scelta/e</span>
                </div>

                {errors.items && (
                  <p className="text-[13px] text-[#E8734A]">{errors.items}</p>
                )}

                {reservedItems.length === 0 ? (
                  <div className="p-6 rounded-[10px] border border-dashed border-[#ded1c1] text-center text-[14px] text-[#706441] font-sans">
                    Nessuna bottiglia aggiunta. Scegliete un’edizione qui sotto.
                    <div className="mt-3">
                      <button
                        onClick={() => onUpdateQuantity('edition-cru', 1)}
                        className="text-[12px] uppercase tracking-wider text-[#2a2713] font-medium underline underline-offset-4 cursor-pointer"
                      >
                        + Aggiungi Cru Singolo Annata 2026 (CHF 44)
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {reservedItems.map(({ edition, quantity }) => (
                      <div
                        key={edition.id}
                        className="p-3.5 rounded-[8px] border border-[#ded1c1] bg-[#ded1c1]/15 flex items-center justify-between"
                      >
                        <div>
                          <h4 className="text-[14.5px] font-medium text-[#2a2713]">{edition.name}</h4>
                          <span className="text-[12.5px] text-[#706441]">CHF {edition.price} cad.</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <div className="flex items-center border border-[#ded1c1] rounded-[6px] bg-white overflow-hidden">
                            <button
                              onClick={() => onUpdateQuantity(edition.id, -1)}
                              className="w-8 h-8 flex items-center justify-center text-[#706441] hover:bg-[#ded1c1]/30 text-[15px] cursor-pointer"
                            >
                              −
                            </button>
                            <span className="w-8 h-8 flex items-center justify-center text-[13.5px] font-medium tabular-nums">
                              {quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(edition.id, 1)}
                              className="w-8 h-8 flex items-center justify-center text-[#706441] hover:bg-[#ded1c1]/30 text-[15px] cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-[13.5px] font-medium text-[#2a2713] tabular-nums min-w-[60px] text-right">
                            CHF {quantity * edition.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Opzione Confezione Regalo in Lino */}
              <div className="pt-2">
                <label className="flex items-start gap-3 p-4 rounded-[8px] border border-[#ded1c1] bg-white/60 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeLinenGiftWrap}
                    onChange={(e) => setIncludeLinenGiftWrap(e.target.checked)}
                    className="mt-1 accent-[#706441] rounded"
                  />
                  <div className="text-[13.5px] font-sans leading-snug">
                    <span className="font-medium text-[#2a2713] block">
                      Involucro di Lino Grezzo e Sigillo in Ceralacca (+CHF 12)
                    </span>
                    <span className="text-[#706441]">
                      Include un sigillo botanico impresso a caldo e cartiglio calligrafato a mano.
                    </span>
                  </div>
                </label>
              </div>

              {/* Modulo Dati di Consegna */}
              <form onSubmit={handleConfirm} className="space-y-4 pt-2">
                <span className="text-[11.5px] uppercase tracking-[0.16em] font-sans text-[#706441] block font-medium">
                  DESTINAZIONE DI CONSEGNA
                </span>

                {/* Nome e Cognome */}
                <div>
                  <label className="block text-[13.5px] font-sans text-[#2a2713] mb-1.5">
                    Nome e Cognome del Destinatario
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="es. Giovanni Rossi"
                    className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#ded1c1] bg-white text-[14.5px] text-[#2a2713] focus:outline-none focus:border-[#706441]"
                  />
                  {errors.fullName && (
                    <span className="text-[12px] text-[#E8734A] mt-1 block">{errors.fullName}</span>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[13.5px] font-sans text-[#2a2713] mb-1.5">
                    Indirizzo Email (per certificato di cantina e tracciamento)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="giovanni.rossi@ticino.ch"
                    className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#ded1c1] bg-white text-[14.5px] text-[#2a2713] focus:outline-none focus:border-[#706441]"
                  />
                  {errors.email && (
                    <span className="text-[12px] text-[#E8734A] mt-1 block">{errors.email}</span>
                  )}
                </div>

                {/* Indirizzo */}
                <div>
                  <label className="block text-[13.5px] font-sans text-[#2a2713] mb-1.5">
                    Indirizzo (Via e numero civico)
                  </label>
                  <input
                    type="text"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Via Nassa 12"
                    className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#ded1c1] bg-white text-[14.5px] text-[#2a2713] focus:outline-none focus:border-[#706441]"
                  />
                  {errors.shippingAddress && (
                    <span className="text-[12px] text-[#E8734A] mt-1 block">
                      {errors.shippingAddress}
                    </span>
                  )}
                </div>

                {/* Città e NPA */}
                <div>
                  <label className="block text-[13.5px] font-sans text-[#2a2713] mb-1.5">
                    Città e NPA (Codice Postale Svizzero)
                  </label>
                  <input
                    type="text"
                    value={cityPostal}
                    onChange={(e) => setCityPostal(e.target.value)}
                    placeholder="6900 Lugano"
                    className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#ded1c1] bg-white text-[14.5px] text-[#2a2713] focus:outline-none focus:border-[#706441]"
                  />
                  {errors.cityPostal && (
                    <span className="text-[12px] text-[#E8734A] mt-1 block">{errors.cityPostal}</span>
                  )}
                </div>

                {/* Note per la consegna */}
                <div>
                  <label className="block text-[13.5px] font-sans text-[#706441] mb-1.5">
                    Istruzioni di consegna o codice portone (facoltativo)
                  </label>
                  <input
                    type="text"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="Lasciare presso la reception se assente"
                    className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#ded1c1] bg-white text-[14.5px] text-[#2a2713] focus:outline-none focus:border-[#706441]"
                  />
                </div>

                {/* Riepilogo Calcoli */}
                <div className="pt-4 border-t border-[#ded1c1] space-y-2 text-[13.5px] font-sans text-[#706441]">
                  <div className="flex justify-between">
                    <span>Subtotale Bottiglie</span>
                    <span className="tabular-nums text-[#2a2713]">CHF {subtotal}</span>
                  </div>
                  {includeLinenGiftWrap && (
                    <div className="flex justify-between">
                      <span>Confezione di Pregio in Lino</span>
                      <span className="tabular-nums text-[#2a2713]">CHF 12</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Spedizione con Protezione Termica</span>
                    <span className="tabular-nums text-[#2a2713]">
                      {shippingFee === 0 ? 'Offerta da Terra Solis (oltre CHF 100)' : 'CHF 14'}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-[#ded1c1]/80 text-[16.5px] font-medium text-[#2a2713]">
                    <span>Totale Allocazione</span>
                    <span className="tabular-nums">CHF {totalAmount}</span>
                  </div>
                </div>

                {/* Bottone d'azione */}
                <button
                  type="submit"
                  disabled={subtotal === 0}
                  className="w-full h-[48px] rounded-[10px] bg-[#E8734A] text-white text-[12px] uppercase tracking-widest font-sans font-medium flex items-center justify-center gap-2 hover:bg-[#d6653d] disabled:opacity-40 disabled:hover:bg-[#E8734A] transition-all mt-4 cursor-pointer"
                >
                  <span>Conferma Allocazione di Raccolta</span>
                  <span className="text-[14px]">→</span>
                </button>
              </form>
            </>
          )}
        </div>

        {/* Chiusura pannello */}
        <div className="p-6 border-t border-[#ded1c1] bg-[#ded1c1]/10 text-center">
          <span className="text-[11px] uppercase tracking-widest text-[#6b6b5e] font-sans">
            IMBOTTIGLIAMENTO DI TENUTA N. 14 · SPEDIZIONI DA NOVEMBRE 2026
          </span>
        </div>
      </div>
    </div>
  );
};
