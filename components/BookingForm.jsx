import { useState } from "react";

function BookingForm() {

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      e.target.reset();
    }, 3000);
  };

  return (
    <section id="booking" className="py-20 m-4">

      <div className="container">

        <div className="row justify-content-center">

          <div className="col-lg-9">

            <div className="text-center mb-5">

              <span className="text-primary fw-semibold">
                GET STARTED
              </span>

              <h2 className="display-5 fw-bold mt-2">
                Let's Start Your Project
              </h2>

              <p className="text-secondary">
                Tell us about your requirement and our team will
                get in touch with you.
              </p>

            </div>

            <div className="bg-white rounded-4 shadow p-4 p-md-5">

              {submitted && (
                <div className="alert alert-success">
                  <i className="bi bi-check-circle me-2"></i>
                  Thank you! Your request has been submitted successfully.
                </div>
              )}

              <form onSubmit={handleSubmit} className="mb-4">

                <div className="row g-4">

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter your name"
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      className="form-control form-control-lg"
                      placeholder="Enter phone number"
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="Enter email"
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Select Service
                    </label>

                    <select
                      className="form-select form-select-lg"
                      required
                    >
                      <option value="">
                        Select a service
                      </option>

                      <option>
                        Window Work
                      </option>

                      <option>
                        Cupboard Work
                      </option>

                      <option>
                        Interior Work
                      </option>

                      <option>
                        Drafting Work
                      </option>

                      <option>
                        Other
                      </option>

                    </select>

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Project Location
                    </label>

                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter location"
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Preferred Date
                    </label>

                    <input
                      type="date"
                      className="form-control form-control-lg"
                    />

                  </div>

                  <div className="col-12">

                    <label className="form-label fw-semibold">
                      Tell Us About Your Requirement
                    </label>

                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Describe your project..."
                      required
                    ></textarea>

                  </div>

                  <div className="col-12">

                    <label className="form-label fw-semibold">
                      Upload Reference Image
                    </label>

                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                    />

                  </div>

                  <div className="col-12 text-center">

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg rounded-pill px-5"
                    >
                      Submit Request
                      <i className="bi bi-arrow-right ms-2"></i>
                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default BookingForm;