import React from 'react';

export type UserRole = 'tenant' | 'landlord' | 'provider' | 'admin' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Property {
  id: string;
  title: string;
  address: string;
  price: number;
  type: 'Apartment' | 'House' | 'Studio';
  bedrooms: number;
  bathrooms: number;
  image: string;
  isAvailable: boolean;
  landlordId: string;
  rating: number;
}

export interface Service {
  id: string;
  name: string;
  category: 'Moving' | 'Cleaning' | 'Plumbing' | 'Fumigation';
  providerName: string;
  priceStart: number;
  rating: number;
  image: string;
}

export interface Booking {
  id: string;
  itemId: string;
  itemType: 'property' | 'service';
  date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  amount: number;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: React.ReactNode;
}