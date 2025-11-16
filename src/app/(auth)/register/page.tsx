'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? 'Registrasi gagal');
      } else {
        router.push('/');
      }
    } catch {
      setError('Terjadi kesalahan network');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="ftco-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div className="wrap">
              <div
                className="img"
                style={{ backgroundImage: 'url(/asset/img/slider_1.jpg)' }}
              />
              <div className="login-wrap p-4 p-md-5">
                <div className="d-flex">
                  <div className="w-100">
                    <h3 className="mb-4">Sign Up</h3>
                  </div>
                </div>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit} className="signin-form">
                  <div className="form-group">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      required
                      placeholder="Email"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      id="namalengkap"
                      name="namalengkap"
                      type="text"
                      className="form-control"
                      required
                      placeholder="Nama Lengkap"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      id="nohp"
                      name="nohp"
                      type="text"
                      className="form-control"
                      required
                      placeholder="Nomor Handphone"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      className="form-control"
                      required
                      placeholder="Password"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      id="cpassword"
                      name="cpassword"
                      type="password"
                      className="form-control"
                      required
                      placeholder="Konfirmasi Password"
                    />
                  </div>
                  <div className="form-group">
                    <button
                      disabled={loading}
                      type="submit"
                      className="form-control btn btn-primary rounded submit px-3"
                    >
                      {loading ? 'Memproses...' : 'Sign Up'}
                    </button>
                  </div>
                </form>
                <p className="text-center">
                  Sudah punya akun? <a href="/login">Sign In</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
