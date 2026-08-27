function Services() {

  const services = [
    {
      icon: "bi bi-window",
      title: "Window Work",
      description:
        "Customized window solutions designed for functionality, appearance and comfort.",
    },
    {
      icon: "bi bi-clipboard-check",
      title: "Cupboard Work",
      description:
        "Professional cupboard-related work and solutions based on your requirements.",
    },
    {
      icon: "bi bi-house-door",
      title: "Interior Work",
      description:
        "Creative and practical interior solutions for homes, offices and commercial spaces.",
    },
    {
      icon: "bi bi-rulers",
      title: "Drafting Work",
      description:
        "Accurate drafting and design solutions prepared according to project requirements.",
    },
  ];

  return (
    <section id="services" className="py-20 pt-5 m-5">

      <div className="container">

        <div className="text-center mb-5">

          <span className="text-primary fw-semibold">
            WHAT WE DO
          </span>

          <h2 className="display-5 fw-bold mt-2">
            Our Services
          </h2>

          <p className="text-secondary mx-auto max-w-2xl">
            From initial ideas to final execution, we provide
            professional solutions tailored to your project.
          </p>

        </div>

        <div className="row g-4">

          {services.map((service, index) => (

            <div className="col-md-6 col-lg-3" key={index}>

              <div className="service-card bg-white rounded-4 shadow-sm p-4 h-100">

                <div className="service-icon mb-4">
                  <i className={`${service.icon} fs-2`}></i>
                </div>

                <h4 className="fw-bold mb-3">
                  {service.title}
                </h4>

                <p className="text-secondary">
                  {service.description}
                </p>

                <a
                  href="#booking"
                  className="text-primary text-decoration-none fw-semibold"
                >
                  Request Service
                  <i className="bi bi-arrow-right ms-2"></i>
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;