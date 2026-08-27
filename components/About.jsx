import { Link } from "react-router-dom";

function About() {
  return (
    <section id="about" className="py-20 bg-light m-4">

      <div className="container">

        <div className="row align-items-center g-5">

          {/* Image */}
          <div className="col-lg-6">

            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
              alt="Our Work"
              className="img-fluid rounded-4 shadow"
            />

          </div>

          {/* Content */}
          <div className="col-lg-6">

            <span className="text-primary fw-semibold text text-4xl">
              ABOUT US
            </span>

            <h2 className="display-5 fw-bold mt-2 mb-4">
              Turning Ideas Into
              <span className="text-primary"> Reality</span>
            </h2>

            <p className="text-secondary fs-5">
              Minutes Drafting provides professional drafting,
              window, cupboard and interior solutions for residential,
              commercial and other projects.
            </p>

            <p className="text-secondary">
              We focus on understanding every customer's requirement
              and delivering practical, creative and quality solutions.
            </p>

            <Link
              to="/contacts"
              className="btn btn-dark rounded-pill px-4 mt-3"
            >
              Start Your Project
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>

          </div>

        </div>

        {/* Statistics */}
        <div className="row mt-5 g-4 text-center">

          <div className="col-6 col-lg-3">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h2 className="fw-bold text-primary">10+</h2>
              <p className="mb-0 text-secondary">
                Years Experience
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h2 className="fw-bold text-primary">500+</h2>
              <p className="mb-0 text-secondary">
                Projects Completed
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h2 className="fw-bold text-primary">450+</h2>
              <p className="mb-0 text-secondary">
                Happy Customers
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h2 className="fw-bold text-primary">100%</h2>
              <p className="mb-0 text-secondary">
                Quality Focus
              </p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;