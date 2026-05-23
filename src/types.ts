/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Saree {
  id: string;
  name: string;
  category: "kanchipuram" | "banarasi" | "ilkal" | "mysore" | "wedding" | "organza";
  fabric: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images: string[];
  description: string;
  color: string;
  borderType: string;
  blouseIncluded: boolean;
  length: string;
  weavingTime: string;
  zariType: string;
  care: string;
  sku: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
  handloom: boolean;
}

export interface CartItem {
  saree: Saree;
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerDetails: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
    state: string;
  };
  paymentMethod: "cod" | "online";
  paymentId?: string;
  shippingOption: "standard" | "express";
  shippingFee: number;
  totalAmount: number;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered";
}

export interface FilterState {
  search: string;
  category: string;
  color: string;
  priceRange: [number, number];
  sort: "featured" | "price-low" | "price-high" | "rating";
  handloomOnly: boolean;
}
