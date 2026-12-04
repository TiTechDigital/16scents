export interface Fragrance {
  id: string;
  name: string;
  tagline: string;
  image: string;  // Now uses full path
  images?: string[]; // Multiple images support
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  fullDescription: string;
}
