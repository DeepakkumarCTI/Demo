function Process() {

  const steps = [
    {
      number: "01",
      icon: "bi bi-chat-dots",
      title: "Tell Us Your Requirement",
      description:
        "Share your project requirements with our team.",
    },
    {
      number: "02",
      icon: "bi bi-pencil",
      title: "Discuss & Plan",
      description:
        "We understand your needs and plan the right solution.",
    },
    {
      number: "03",
      icon: "bi bi-rulers",
      title: "Design & Draft",
      description:
        "Our team prepares the required design or drafting work.",
    },
    {
      number: "04",
      icon: "bi bi-tools",
      title: "Work & Execute",
      description:
        "The planned work is carried out with attention to quality.",
    },
    {
      number: "05",
      icon: "bi bi-check-circle",
      title: "Final Delivery",
      description:
        "We complete the project and deliver the final result.",
    },
  ];

  return (
    <section className="py-20">

      <div className="container">

        <div className="text-center mb-5">

          <span className="text-primary fw-semibold">
            HOW IT WORKS
          </span>

          <h2 className="display-5 fw-bold mt-2">
            Our Simple Process
          </h2>

        </div>

        <div className="row g-4">

          {steps.map((step, index) => (

            <div className="col-md-6 col-lg" key={index}>

              <div className="text-center process-card">

                <div className="process-number mx-auto mb-3">
                  {step.number}
                </div>

                <i
                  className={`${step.icon} text-primary fs-2`}
                ></i>

                <h5 className="fw-bold mt-3">
                  {step.title}
                </h5>

                <p className="text-secondary">
                  {step.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Process;