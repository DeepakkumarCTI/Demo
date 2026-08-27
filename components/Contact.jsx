function Contact() {
  return (
    <section id="contact" className="py-20 bg-light">

      <div className="container p-2">

        <div className="text-center mb-5">

          <span className="text-primary fw-semibold ">
            CONTACT US
          </span>

          <h2 className="display-5 fw-bold mt-2">
            Get In Touch
          </h2>

          <p className="text-secondary">
            Have a question or planning a project? Contact us today.
          </p>

        </div>

        <div className="row g-4">

          <div className="col-md-4">

            <div className="bg-white rounded-4 shadow-sm p-4 text-center h-100">

              <div className="contact-icon mx-auto mb-3">
                <i className="bi bi-geo-alt fs-3"></i>
              </div>

              <h5 className="fw-bold">
                Our Location
              </h5>

              <p className="text-secondary mb-0">
                Coimbatore, Tamil Nadu
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="bg-white rounded-4 shadow-sm p-4 text-center h-100">

              <div className="contact-icon mx-auto mb-3">
                <i className="bi bi-telephone fs-3"></i>
              </div>

              <h5 className="fw-bold">
                Call Us
              </h5>

              <p className="text-secondary mb-0">
                +91 98765 43210
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="bg-white rounded-4 shadow-sm p-4 text-center h-100">

              <div className="contact-icon mx-auto mb-3">
                <i className="bi bi-envelope fs-3"></i>
              </div>

              <h5 className="fw-bold">
                Email Us
              </h5>

              <p className="text-secondary mb-0">
                info@minutesdrafting.com
              </p>

            </div>

          </div>

        </div>

        <div className="mt-5 rounded-4 overflow-hidden shadow p-4 m-2">

          <iframe
            title="Minutes Drafting Location"
            src="https://www.google.com/maps?q=Coimbatore,Tamil Nadu&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>

        </div>

      </div>

    </section>
  );
}

export default Contact;