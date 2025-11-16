// src/lib/db.ts
import mysql, { RowDataPacket, ResultSetHeader } from 'mysql2/promise';
import type { User, Booking } from '@/lib/types';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
});

// Row typed dari MySQL
interface UserRow extends RowDataPacket {
  id: number;
  email: string;
  namalengkap: string;
  nohp: string;
  password: string;
}

interface BookingRow extends RowDataPacket {
  id: number;
  email: string;
  id_kamar: number;
  cekin: string;
  cekout: string;
  created_at?: string;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const [rows] = await pool.query<UserRow[]>(
    'SELECT * FROM pengguna WHERE email = ? LIMIT 1',
    [email],
  );

  if (!rows.length) return null;

  const row = rows[0];

  return {
    id: row.id,
    email: row.email,
    namalengkap: row.namalengkap,
    nohp: row.nohp,
    password: row.password,
  };
}

export async function createUser(params: {
  email: string;
  namalengkap: string;
  nohp: string;
  passwordHashed: string;
}): Promise<User> {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO pengguna (email, namalengkap, nohp, password) VALUES (?, ?, ?, ?)',
    [params.email, params.namalengkap, params.nohp, params.passwordHashed],
  );

  const id = result.insertId;

  return {
    id,
    email: params.email,
    namalengkap: params.namalengkap,
    nohp: params.nohp,
    password: params.passwordHashed,
  };
}

export async function createBooking(params: {
  email: string;
  id_kamar: number;
  cekin: string;
  cekout: string;
}): Promise<Booking> {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO booking_kamar (email, id_kamar, cekin, cekout) VALUES (?, ?, ?, ?)',
    [params.email, params.id_kamar, params.cekin, params.cekout],
  );

  const id = result.insertId;

  return {
    id,
    email: params.email,
    id_kamar: params.id_kamar,
    cekin: params.cekin,
    cekout: params.cekout,
  };
}

export async function getBookingsByEmail(email: string): Promise<Booking[]> {
  const [rows] = await pool.query<BookingRow[]>(
    'SELECT * FROM booking_kamar WHERE email = ? ORDER BY id',
    [email],
  );

  return rows.map((row) => ({
    id: row.id,
    email: row.email,
    id_kamar: row.id_kamar,
    cekin: row.cekin,
    cekout: row.cekout,
    created_at: row.created_at,
  }));
}
