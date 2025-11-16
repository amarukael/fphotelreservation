// src/components/layout/Footer.tsx
export default function Footer() {
  return (
    <footer role="contentinfo" className="probootstrap-footer">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <div className="probootstrap-footer-widget">
              <p className="mt40">
                <img src="/asset/img/logo.png" height={40} alt="Logo" />
              </p>
              <p>Deskripsi singkat hotel.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="probootstrap-footer-widget">
              <h3>Kontak</h3>
              <ul className="probootstrap-contact-info">
                <li>
                  <i className="icon-location2" /> <span>Alamat Hotel</span>
                </li>
                <li>
                  <i className="icon-mail" /> <span>info@hotel.com</span>
                </li>
                <li>
                  <i className="icon-phone2" /> <span>+62-xxx-xxx</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="probootstrap-footer-widget">
              <h3>Sosial Media</h3>
              <ul className="probootstrap-footer-social">
                <li>
                  <a href="#">
                    <i className="icon-twitter" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="icon-facebook" />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="icon-instagram2" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
