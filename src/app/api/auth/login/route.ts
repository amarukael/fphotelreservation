// src/app/api/auth/login/route.ts
import { NextResponse } from 'next/server';
import { findUserByEmail } from '@/lib/db';
import { verifyPassword, signUserToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email dan password wajib diisi' },
        { status: 400 },
      );
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { message: 'Email atau password salah' },
        { status: 401 },
      );
    }

    const valid = verifyPassword(password, user.password);
    if (!valid) {
      return NextResponse.json(
        { message: 'Email atau password salah' },
        { status: 401 },
      );
    }

    const token = signUserToken(user);
    const res = NextResponse.json({
      message: 'Login berhasil',
      user: { ...user, password: undefined },
    });

    res.cookies.set('auth_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      // secure: true,
    });

    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 },
    );
  }
}
