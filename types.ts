
export type Language = 'en' | 'es';
export type View = 'traffic' | 'stream';

export interface Country {
  name: string;
  code: string;
}

export interface Continent {
  name: string;
  countries: Country[];
}

export interface TrafficDataPoint {
  name: string;
  value: number;
}
