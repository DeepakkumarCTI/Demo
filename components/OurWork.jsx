function OurWork() {

  const projects = [
    {
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      title: "Modern Interior",
      category: "Interior",
    },
    {
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      title: "Residential Design",
      category: "Interior",
    },
    {
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      title: "Window Project",
      category: "Windows",
    },
    {
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
      title: "Living Space",
      category: "Interior",
    },
    {
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
      title: "Office Interior",
      category: "Interior",
    },
    {
      image:
        "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=800&q=80",
      title: "Design & Drafting",
      category: "Drafting",
    },
  ];

  return (
    <section id="work" className="py-20 bg-light p-5 m-5">

      <div className="container">

        <div className="text-center mb-5">

          <span className="text-primary fw-semibold">
            OUR PORTFOLIO
          </span>

          <h2 className="display-5 fw-bold mt-2">
            Previous Work
          </h2>

          <p className="text-secondary">
            A look at some of our completed projects.
          </p>

        </div>

        <div className="row g-4">

          {projects.map((project, index) => (

            <div className="col-md-6 col-lg-4" key={index}>

              <div className="project-card rounded-4 overflow-hidden bg-white shadow-sm">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-100 project-image"
                />

                <div className="p-4">

                  <span className="badge bg-primary-subtle text-primary mb-2">
                    {project.category}
                  </span>

                  <h5 className="fw-bold mb-0">
                    {project.title}
                  </h5>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default OurWork;