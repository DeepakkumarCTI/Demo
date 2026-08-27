import React from "react";

function MissViss() {
  return (
    <section className="py-5 bg-light m-5">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Mission & Vision</h2>
          <p className="text-muted">
            Building better spaces through creativity and technology
          </p>
        </div>

        <div className="row g-4">

          {/* Mission */}
          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body">
                <div className="fs-1 mb-3">🎯</div>

                <h3 className="fw-bold mb-3">Our Mission</h3>

                <p className="text-muted">
                  To deliver accurate and creative 3D drawings, building
                  plans, maps, and interior design solutions that turn
                  client ideas into clear and practical designs.
                </p>
              </div>
            </div>
          </div>

          {/* Vision */}
          <div className="col-md-6">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body">
                <div className="fs-1 mb-3">👁️</div>

                <h3 className="fw-bold mb-3">Our Vision</h3>

                <p className="text-muted">
                  To be a trusted leader in 3D visualization, building
                  planning, and interior design by combining creativity,
                  technology, and quality.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default MissViss;