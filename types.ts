export interface DesignRequest {
  image: File | null;
  imageBase64: string | null;
  roomType: string;
  designStyle: string;
  prompt: string;
  constraints: string;
}

export interface GeneratedDesign {
  imageUrl: string;
  timestamp: number;
}

export enum DesignCategory {
  INTERIOR = 'Interior',
  EXTERIOR = 'Exterior',
  LANDSCAPE = 'Landscape'
}

export const ROOM_TYPES: Record<DesignCategory, string[]> = {
  [DesignCategory.INTERIOR]: [
    'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Home Office', 
    'Dining Room', 'Studio', 'Restaurant', 'Retail Store', 'Lobby'
  ],
  [DesignCategory.EXTERIOR]: [
    'Building Facade', 'Balcony', 'Terrace', 'Patio', 'Front Porch', 'Garage'
  ],
  [DesignCategory.LANDSCAPE]: [
    'Garden', 'Backyard', 'Courtyard', 'Driveway', 'Pool Area', 'Park', 'Urban Plaza'
  ]
};

export const DESIGN_STYLES = [
  'Modern', 'Minimalist', 'Scandinavian', 'Industrial', 'Bohemian', 
  'Mid-Century Modern', 'Classic', 'Rustic', 'Farmhouse', 'Zen/Japanese', 
  'Cyberpunk', 'Tropical', 'Mediterranean', 'Art Deco'
];