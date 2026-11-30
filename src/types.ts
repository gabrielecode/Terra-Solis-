export interface Cultivar {
  id: string;
  name: string;
  tagline: string;
  harvestDate: string;
  elevation: string;
  polyphenols: number; // mg/kg
  oleicAcidity: string; // e.g. "0.14%"
  pressTemp: string; // e.g. "23.4°C"
  flavorNotes: string[];
  description: string;
  profile: {
    bitterness: number; // 0-100
    fruitiness: number; // 0-100
    pungency: number; // 0-100
    minerality: number; // 0-100
  };
  recommendedPairing: string;
}

export interface AllocationEdition {
  id: string;
  name: string;
  subname: string;
  volume: string;
  price: number;
  lotNumber: string;
  description: string;
  details: string;
  bottlesRemaining: number;
}

export interface ReservationItem {
  edition: AllocationEdition;
  quantity: number;
}

export interface ReservationOrder {
  orderId: string;
  date: string;
  fullName: string;
  email: string;
  shippingAddress: string;
  cityPostal: string;
  items: ReservationItem[];
  totalAmount: number;
  specialInstructions?: string;
  includeLinenGiftWrap: boolean;
}
