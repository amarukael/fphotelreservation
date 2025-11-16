// src/app/akun/page.tsx
import { redirect } from 'next/navigation';
import { getUserFromCookies } from '@/lib/auth';
import { getBookingsByEmail } from '@/lib/db';

function kamarName(id_kamar: number): string {
  if (id_kamar === 1) return 'Classic Room';
  if (id_kamar === 2) return 'Ultra Superior Room';
  return 'Grand Deluxe Room';
}

export default async function AkunPage() {
  const user = await getUserFromCookies();

  if (!user) {
    redirect('/login');
  }

  const bookings = await getBookingsByEmail(user.email);

  return (
    <>
      <section className="probootstrap-slider flexslider probootstrap-inner">
        {/* Bisa copy hero/slider dari akun.php lama */}
        <ul className="slides">
          <li
            className="overlay"
            style={{ backgroundImage: 'url(/asset/img/slider_1.jpg)' }}
          >
            <div className="container">
              <div className="row">
                <div className="col-md-10 col-md-offset-1">
                  <div className="probootstrap-slider-text text-center">
                    <p>
                      <img
                        src="/asset/img/curve_white.svg"
                        className="seperator probootstrap-animate"
                        alt=""
                      />
                    </p>
                    <h1 className="probootstrap-heading probootstrap-animate">
                      Akun Saya
                    </h1>
                    <div className="probootstrap-animate probootstrap-sub-wrap">
                      Detail profil dan riwayat booking
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <div className="container mid">
        <h3 style={{ textAlign: 'center' }}>
          <b>Selamat Datang!</b>
        </h3>
        <img
          style={{
            display: 'block',
            marginLeft: 'auto',
            marginRight: 'auto',
            width: 200,
            borderRadius: '50%',
          }}
          src="/asset/img/profile.png"
          alt="Profile"
        />
        <br />
        <table style={{ color: 'black', margin: 'auto', width: 'auto' }}>
          <tbody>
            <tr>
              <td style={{ paddingRight: 30 }}>Nama</td>
              <td>: {user.namalengkap}</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>: {user.email}</td>
            </tr>
            <tr>
              <td>No HP</td>
              <td>: {user.nohp}</td>
            </tr>
          </tbody>
        </table>

        <br />
        <br />

        <table className="table table-sm" style={{ color: 'black' }}>
          <thead>
            <tr>
              <th>No</th>
              <th>Kamar</th>
              <th>Check In</th>
              <th>Check Out</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, idx) => (
              <tr key={b.id}>
                <td>{idx + 1}</td>
                <td>{kamarName(b.id_kamar)}</td>
                <td>{b.cekin}</td>
                <td>{b.cekout}</td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan={4}>Belum ada booking</td>
              </tr>
            )}
          </tbody>
        </table>

        <form method="post" action="/api/auth/logout">
          <button
            type="submit"
            className="btn btn-warning"
            style={{ float: 'right' }}
          >
            Logout
          </button>
        </form>
      </div>
    </>
  );
}
