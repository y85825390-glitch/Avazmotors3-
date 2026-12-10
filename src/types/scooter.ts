export type Language = 'uz' | 'ru' | 'en';

export type ThemeMode = 'light' | 'dark';

export type ScooterCategory = 'all' | 'pocket' | 'veloscooter' | 'sport' | 'cargo';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface ScooterColorOption {
  id: string;
  hex: string;
  label: LocalizedText;
}

export interface ScooterModel {
  id: string;
  name: string;
  category: Exclude<ScooterCategory, 'all'>;
  priceUzs: number;
  image: string;
  tagline: LocalizedText;
  description: LocalizedText;
  availability: LocalizedText;
  specs: {
    rangeKm: number;
    topSpeedKmh: number;
    motorWatts: number;
    chargeHours: string;
    weightKg: number;
    battery: string;
  };
  colors: ScooterColorOption[];
}
