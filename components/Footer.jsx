import { Link } from "react-router-dom";

Link

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5">

      <div className="container">

        <div className="row g-5">

          {/* Company */}
          <div className="col-lg-4">

            <h4 className="fw-bold mb-3">
              Minutes<span className="text-primary">Drafting</span>
            </h4>

            <p className="text-light opacity-75">
              Professional drafting, window, cupboard and interior
              solutions designed around your requirements.
            </p>

            <div className="d-flex gap-3 mt-4">

              <a
                href="#"
                className="footer-social"
              >
                <i className="bi bi-instagram"></i>
              </a>

              <a
                href="#"
                className="footer-social"
              >
                <i className="bi bi-facebook"></i>
              </a>

              <a
                href="#"
                className="footer-social"
              >
                <i className="bi bi-whatsapp"></i>
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div className="col-6 col-lg-2">

            <h6 className="fw-bold mb-3">
              Quick Links
            </h6>

            <ul className="list-unstyled footer-links">

              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/services">Services</Link>
              </li>

              <li>
                <Link to="/portfolios">Portfolio</Link>
              </li>

              <li>
                <Link to="/contacts">Contact</Link>
              </li>

            </ul>

          </div>

          {/* Services */}
          <div className="col-6 col-lg-3">

            <h6 className="fw-bold mb-3">
              Services
            </h6>

            <ul className="list-unstyled footer-links">

              <li>
                <Link to="/portfolios">Window Work</Link>
              </li>

              <li>
                <Link to="/portfolios">Cupboard Work</Link>
              </li>

              <li>
                <Link to="/portfolios">Interior Work</Link>
              </li>

              <li>
                <Link to="/portfolios">Drafting Work</Link>
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div className="col-lg-3">

            <h6 className="fw-bold mb-3">
              Contact
            </h6>

            <p className="text-light opacity-75">
              <i className="bi bi-geo-alt me-2"></i>
              Coimbatore, Tamil Nadu
            </p>

            <p className="text-light opacity-75">
              <i className="bi bi-telephone me-2"></i>
              +91 9876543210
            </p>

            <p className="text-light opacity-75">
              <i className="bi bi-envelope me-2"></i>
              info@minutesdrafting.com
            </p>

          </div>

        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pb-4">

          <p className="mb-2 mb-md-0 text-light opacity-75">
            © 2026 Minutes Drafting. All Rights Reserved.
          </p>

          <p className="mb-0 text-light opacity-75">
             Designed with care
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;