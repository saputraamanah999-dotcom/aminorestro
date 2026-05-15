export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Role = "customer" | "admin";
export type OrderStatus = "pending" | "confirmed" | "preparing" | "ready" | "delivering" | "completed" | "cancelled";
export type BookingStatus = "pending" | "confirmed" | "seated" | "completed" | "cancelled";

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  role: Role;
  is_online: boolean;
  last_seen_at: string | null;
  created_at: string;
}

export interface MenuItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  image_url: string | null;
  is_available: boolean;
  labels: string[];
  sort_order: number;
  created_at: string;
}

export interface CartLine {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
  quantity: number;
}

export interface Order {
  id: string;
  user_id: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  address: string;
  notes: string | null;
  status: OrderStatus;
  total: number;
  latitude: number | null;
  longitude: number | null;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string | null;
  name: string;
  price: number;
  quantity: number;
}

export interface Booking {
  id: string;
  user_id: string | null;
  name: string;
  phone: string;
  guests: number;
  booking_at: string;
  notes: string | null;
  status: BookingStatus;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string | null;
  name: string;
  rating: number;
  comment: string;
  admin_reply: string | null;
  is_published: boolean;
  created_at: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  image_url: string;
  category: string;
  sort_order: number;
  is_published: boolean;
}

export interface CafeSetting {
  id: string;
  key: string;
  value: Json;
}
