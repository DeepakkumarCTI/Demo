import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      id="home"
      className="hero-section min-h-screen flex items-center pt-20 mt-4"
    >
      <div className="container">
        <div className="row align-items-center g-5">

          {/* Left */}
          <div className="col-lg-6">

            <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3">
              Professional Design & Drafting Solutions
            </span>

            <h1 className="display-3 fw-bold text-dark mb-4">
              Transforming Spaces
              <span className="text-primary"> With Precision & Style</span>
            </h1>

            <p className="lead text-secondary mb-4">
              Professional drafting, window, cupboard and interior
              solutions designed to bring your ideas to life.
            </p>

            <div className="d-flex flex-wrap gap-3">

              <Link
                to="/contacts"
                className="btn btn-primary btn-lg rounded-pill px-4"
              >
                Book a Service
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>

              <Link
                to="/portfolios"
                className="btn btn-outline-dark btn-lg rounded-pill px-4"
              >
                View Our Work
              </Link>

            </div>

            <div className="flex flex-wrap gap-4 mt-5 text-secondary">

              <div>
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                Professional Work
              </div>

              <div>
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                Quality Materials
              </div>

              <div>
                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                Custom Solutions
              </div>

            </div>

          </div>

          {/* Right */}
          <div className="col-lg-6">

            <div className="hero-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"
                alt="Interior Design"
                className="img-fluid rounded-4 shadow-lg hero-image"
              />

              <div className="hero-floating-card bg-white shadow-lg rounded-4 p-3">

                <div className="d-flex align-items-center">

                  <div className="bg-primary text-white rounded-circle p-3 me-3">
                    <i className="bi bi-award fs-4"></i>
                  </div>

                  <div>
                    <h6 className="fw-bold mb-1">
                      Quality First
                    </h6>

                    <small className="text-secondary">
                      Built with precision
                    </small>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;