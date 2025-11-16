// src/app/api/bookings/route.ts
import { NextResponse } from 'next/server';
import { getBookingsByEmail, createBooking } from '@/lib/db';
import { getUserFromCookies } from '@/lib/auth';

export async function GET() {
  const user = await getUserFromCookies();

  if (!user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const bookings = await getBookingsByEmail(user.email);
  return NextResponse.json({ bookings });
}

export async function POST(req: Request) {
  const user = await getUserFromCookies();

  if (!user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { id_kamar, cekin, cekout } = body;

  if (!id_kamar || !cekin || !cekout) {
    return NextResponse.json(
      { message: 'Semua field booking wajib diisi' },
      { status: 400 },
    );
  }

  const booking = await createBooking({
    email: user.email,
    id_kamar: Number(id_kamar),
    cekin,
    cekout,
  });

  return NextResponse.json(
    { message: 'Booking berhasil', booking },
    { status: 201 },
  );
}
