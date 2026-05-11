export interface Product {
  id: string;
  name: string;
  category: 'maize' | 'vegetables' | 'legumes' | 'tubers';
  variety: string;
  maturityDays: number;
  yieldPotential: string;
  diseaseResistance: string[];
  regionRecommended: string[];
  price: number;
  unit: string;
  inStock: boolean;
  seasonal: boolean;
  preOrderDate?: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  farmerName: string;
  location: string;
  crop: string;
  quote: string;
  beforeImage: string;
  afterImage: string;
  avatar: string;
  yieldIncrease: string;
}

export interface GrowingGuide {
  id: string;
  cropName: string;
  icon: string;
  sections: {
    title: string;
    content: string;
  }[];
}

export interface AgronomicQuestion {
  id: string;
  farmerName: string;
  phone: string;
  crop: string;
  question: string;
  urgency: 'low' | 'medium' | 'high';
}