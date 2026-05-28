export interface Product {
  id: string;
  name: string;
  sku: string;
  stock: number;
  minLimit: number;
  price: number;
  category: string;
  unit: string;
  lastUpdated: string;
}

export interface ActivityLog {
  id: string;
  type: 'entrada' | 'saida' | 'ajuste';
  productName: string;
  quantity: number;
  timestamp: string;
  user: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  content: string;
  rating: number;
  businessType: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnually: number;
  description: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface ContactLead {
  name: string;
  email: string;
  phone: string;
  companySize: string;
  message?: string;
}
