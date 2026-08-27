import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm fixed-top">
      <div className="container">

        {/* Logo */}
        <a
          className="navbar-brand fw-bold fs-4 text-dark"
          href="#home"
        >
          <i className="bi bi-pencil-square me-2 text-primary"></i>
          Minutes<span className="text-primary">Drafting</span>
        </a>

        {/* Mobile Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div
          className="collapse navbar-collapse"
          id="mainNavbar"
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/services">
                Services
              </Link>
            </li>

            {/* <li className="nav-item">
              <Link className="nav-link" to="/portfolio">
                Our Work
              </Link>
            </li> */}

            <li className="nav-item">
              <Link className="nav-link" to="/Portfolios">
                Portfolio
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contacts">
                Contact
              </Link>
            </li>

          </ul>

          <Link
            to="/contacts"
            className="btn btn-primary rounded-pill px-4"
          >
            Book a Service
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;