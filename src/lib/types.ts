// lib/types.ts

export interface Service {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
}

export interface Business {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  description: string;
  contactInfo: {
    address: string;
    phone: string;
    email: string;
  };
  services: Service[];
}
