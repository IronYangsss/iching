export interface Trigram {
  id: number;
  name: string; // e.g., "乾"
  pinyin: string; // e.g., "Qián"
  nature: string; // e.g., "Heaven"
  lines: number[]; // 1 for Yang, 0 for Yin. Bottom to Top.
  symbol: string; // Unicode char
}

export interface HexagramData {
  name: string;
  pinyin: string;
  meaning: string;
  description: string;
}

// Map key is `upperId-lowerId`
export type HexagramMap = Record<string, HexagramData>;

export enum SlotType {
  UPPER = 'UPPER',
  LOWER = 'LOWER'
}