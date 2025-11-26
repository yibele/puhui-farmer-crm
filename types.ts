export enum UserRole {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF'
}

export interface Farmer {
  id: string;
  name: string;
  phone: string;
  idCard?: string; // Identity Card Number
  bankAccount?: string; // For financial settlements
  contractDate: string;
  address: string;
  acreage: number; // in Mu (亩)
  status: 'active' | 'pending' | 'inactive';
  contractImages?: string[]; // URLs for contract photos
}

export interface SeedRecord {
  id: string;
  farmerId: string;
  farmerName: string;
  seedType: string;
  quantity: number;
  date: string;
  distributor: string;
}

export interface PlantingGuidance {
  id: string;
  farmerId: string;
  farmerName: string;
  guidanceType: 'fertilizer' | 'pesticide' | 'technical' | 'other';
  notes: string;
  date: string;
  technician: string;
}

export interface Acquisition {
  id: string;
  farmerId: string;
  farmerName: string;
  productType: string;
  quantity: number; // kg
  pricePerKg: number;
  totalAmount: number;
  date: string;
  status: 'pending' | 'settled';
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'seed' | 'fertilizer' | 'crop' | 'other';
  quantity: number;
  unit: string;
  location: string;
}

export interface Settlement {
  id: string;
  farmerId: string;
  farmerName: string;
  totalAcquisitionAmount: number;
  deductions: number; // e.g. for seeds/fertilizer cost recovery
  finalPayment: number;
  status: 'paid' | 'unpaid';
  date: string;
  relatedAcquisitionIds: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}