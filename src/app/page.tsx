// src/app/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
};

export default function HomePage() {
  return (
    <>
      {/* Slider / Hero */}
      <section className="probootstrap-slider flexslider">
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
                      Selamat Datang di Hotel Kami
                    </h1>
                    <div className="probootstrap-animate probootstrap-sub-wrap">
                      Deskripsi singkat hotel
                    </div>
                    <p className="probootstrap-animate">
                      <a href="/booking" className="btn btn-primary">
                        Reserve now
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </section>

      {/* Section layanan (contoh) */}
      <section className="probootstrap-section">
        <div className="container">
          <div className="row mb30">
            <div className="col-md-8 col-md-offset-2 probootstrap-section-heading text-center">
              <h2>Jelajahi Layanan Kami</h2>
              <p className="lead">Deskripsi</p>
              <p>
                <img
                  src="/asset/img/curve.svg"
                  className="svg"
                  alt=""
                />
              </p>
            </div>
          </div>
          {/* Tambah konten layanan */}
        </div>
      </section>
    </>
  );
}
