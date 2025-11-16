// src/lib/types.ts
export interface User {
  id: number;
  email: string;
  namalengkap: string;
  nohp: string;
  password: string; // hashed
}

export interface Booking {
  id: number;
  email: string;
  id_kamar: number;
  cekin: string;  // ISO date string (YYYY-MM-DD)
  cekout: string; // ISO date string
  created_at?: string;
}
