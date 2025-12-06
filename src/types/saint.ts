export interface Saint {
  id: string;
  name: string;
  feastDay: string; // Format: "MM-DD"
  title?: string; // e.g., "Doctor of the Church", "Apostle", "Martyr"
  birthYear?: number;
  deathYear?: number;
  biography: string;
  teachings: string[];
  patronOf?: string[];
  quotes?: string[];
  imageUrl?: string;
}

export interface DailySaint {
  date: string; // Format: "YYYY-MM-DD"
  saint: Saint;
}
