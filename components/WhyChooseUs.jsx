function WhyChooseUs() {

  const reasons = [
    {
      icon: "bi bi-bullseye",
      title: "Precision Work",
      description:
        "We focus on accuracy and attention to detail in every project.",
    },
    {
      icon: "bi bi-gem",
      title: "Quality",
      description:
        "Quality materials and professional workmanship are our priority.",
    },
    {
      icon: "bi bi-lightbulb",
      title: "Custom Solutions",
      description:
        "Every project is approached according to the customer's requirements.",
    },
    {
      icon: "bi bi-people",
      title: "Customer Focus",
      description:
        "We maintain clear communication and understand your needs.",
    },
  ];

  return (
    <section className="py-20 bg-dark text-white p-4">

      <div className="container">

        <div className="text-center mb-5">

          <span className="text-primary fw-semibold">
            WHY CHOOSE US
          </span>

          <h2 className="display-5 fw-bold mt-2">
            Built Around Your Needs
          </h2>

          <p className="text-light opacity-75">
            We combine experience, quality and creativity to deliver
            solutions that make a difference.
          </p>

        </div>

        <div className="row g-4">

          {reasons.map((reason, index) => (

            <div className="col-md-6 col-lg-3" key={index}>

              <div className="border border-secondary rounded-4 p-4 h-100">

                <i
                  className={`${reason.icon} text-primary fs-1`}
                ></i>

                <h4 className="fw-bold mt-4">
                  {reason.title}
                </h4>

                <p className="text-light opacity-75 mb-0">
                  {reason.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;