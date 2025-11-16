// src/app/room/page.tsx
import type { Metadata } from 'next';
import RoomCard from '@/components/ui/RoomCard';

export const metadata: Metadata = {
  title: 'Kamar Kami',
};

export default function RoomPage() {
  return (
    <>
      <section className="probootstrap-slider flexslider probootstrap-inner">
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
                      Kamar Kami
                    </h1>
                    <div className="probootstrap-animate probootstrap-sub-wrap">
                      Deskripsi
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <section className="probootstrap-section">
        <div className="container">
          <div className="row">
            <RoomCard
              name="Classic Room"
              price="Rp.200.000/Malam"
              rating={4.0}
              image="/asset/img/img_1.jpg"
            />
            <RoomCard
              name="Ultra Superior Room"
              price="Rp.350.000/Malam"
              rating={4.5}
              image="/asset/img/img_2.jpg"
            />
            {/* Tambahkan kamar lain mengikuti HTML aslinya */}
          </div>
        </div>
      </section>
    </>
  );
}
