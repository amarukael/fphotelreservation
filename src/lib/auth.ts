// src/lib/auth.ts
import crypto from 'crypto';
import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { cookies } from 'next/headers';
import type { User } from '@/lib/types';

// Payload yang disimpan di dalam JWT
export interface JwtPayload {
  id: number;
  email: string;
  namalengkap: string;
  nohp: string;
  iat?: number;
  exp?: number;
}

const JWT_SECRET: Secret = (process.env.JWT_SECRET || 'dev-secret') as Secret;
const DEFAULT_EXPIRES_IN: SignOptions['expiresIn'] = '7d';

export function hashPassword(raw: string): string {
  return crypto.createHash('sha256').update(raw).digest('hex');
}

export function verifyPassword(raw: string, hashed: string): boolean {
  return hashPassword(raw) === hashed;
}

export function signUserToken(user: User): string {
  const payload: JwtPayload = {
    id: user.id,
    email: user.email,
    namalengkap: user.namalengkap,
    nohp: user.nohp,
  };

  // Ambil dari env kalau ada, kalau nggak pakai default '7d'
  const envExpiresIn = process.env.JWT_EXPIRES_IN as SignOptions['expiresIn'] | undefined;
  const expiresIn: SignOptions['expiresIn'] = envExpiresIn || DEFAULT_EXPIRES_IN;

  const options: SignOptions = {
    expiresIn,
  };

  // Overload: (payload, secret, options)
  return jwt.sign(payload, JWT_SECRET, options);
}

export function verifyUserToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
}

// Ambil user dari cookie "auth_token"
export async function getUserFromCookies(): Promise<JwtPayload | null> {
  // Di environment kamu, TypeScript bisa mengira cookies() mengembalikan Promise,
  // jadi kita pakai await supaya aman di kedua kasus.
  const cookieStore = await (cookies() as any);
  const token = cookieStore.get('auth_token')?.value;

  if (!token) return null;

  return verifyUserToken(token);
}
