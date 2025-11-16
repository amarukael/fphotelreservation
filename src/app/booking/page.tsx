'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface BookingFormState {
  fname: string;
  lname: string;
  email: string;
  room: string;
  cekin: string;
  cekout: string;
}

export default function BookingPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<BookingFormState>({
    fname: '',
    lname: '',
    email: '',
    room: '',
    cekin: '',
    cekout: '',
  });

  // OPTIONAL: bisa fetch user info dari /api/me jika ingin prefill email
  useEffect(() => {
    // misal nanti ada endpoint /api/me
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id_kamar: Number(form.room),
          cekin: form.cekin,
          cekout: form.cekout,
        }),
      });

      const json = await res.json();
      if (res.status === 401) {
        router.push('/login');
        return;
      }

      if (!res.ok) {
        setError(json.message ?? 'Booking gagal');
      } else {
        setSuccess('Booking berhasil!');
      }
    } catch {
      setError('Terjadi kesalahan network');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="probootstrap-slider flexslider probootstrap-inner">
        {/* header hero booking, copy dari booking.php */}
      </section>

      <section className="probootstrap-section">
        <div className="container">
          <div className="row probootstrap-gutter40">
            <div className="col-md-8">
              <h2 className="mt0">Booking Formulir</h2>

              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <form onSubmit={handleSubmit} className="probootstrap-form">
                {/* Nama depan / belakang (hanya front-end) */}
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label htmlFor="fname">Nama Depan</label>
                      <input
                        type="text"
                        className="form-control"
                        id="fname"
                        name="fname"
                        value={form.fname}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label htmlFor="lname">Nama Belakang</label>
                      <input
                        type="text"
                        className="form-control"
                        id="lname"
                        name="lname"
                        value={form.lname}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>

                {/* Email hanya untuk display; backend pakai email dari token */}
                <div className="form-group">
                  <label htmlFor="email">Email (opsional)</label>
                  <div className="form-field">
                    <i className="icon icon-mail" />
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Pilih kamar */}
                <div className="form-group">
                  <label htmlFor="room">Kamar</label>
                  <div className="form-field">
                    <i className="icon icon-chevron-down" />
                    <select
                      name="room"
                      id="room"
                      className="form-control"
                      value={form.room}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        Pilih Kamar
                      </option>
                      <option value="1">Classic Room</option>
                      <option value="2">Ultra Superior Room</option>
                      <option value="3">Grand Deluxe Room</option>
                    </select>
                  </div>
                </div>

                {/* Check in/out */}
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label htmlFor="cekin">Check In</label>
                      <div className="form-field">
                        <i className="icon icon-calendar2" />
                        <input
                          type="date"
                          className="form-control"
                          id="cekin"
                          name="cekin"
                          value={form.cekin}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label htmlFor="cekout">Check Out</label>
                      <div className="form-field">
                        <i className="icon icon-calendar2" />
                        <input
                          type="date"
                          className="form-control"
                          id="cekout"
                          name="cekout"
                          value={form.cekout}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <input
                    type="submit"
                    className="btn btn-primary btn-lg"
                    id="submit"
                    value={loading ? 'Memproses...' : 'Booking'}
                    disabled={loading}
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
