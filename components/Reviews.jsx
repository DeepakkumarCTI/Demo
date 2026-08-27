function Reviews() {

  const reviews = [
    {
      name: "Arun Kumar",
      service: "Interior Work",
      review:
        "Very good quality work. They understood exactly what we needed and completed the work neatly.",
    },
    {
      name: "Priya S",
      service: "Window Work",
      review:
        "Professional service and good communication throughout the project. Really happy with the final result.",
    },
    {
      name: "Karthik R",
      service: "Drafting Work",
      review:
        "The drafting work was accurate and completed on time. I would definitely recommend their service.",
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-light p-5 m-5">

      <div className="container">

        <div className="text-center mb-5">

          <span className="text-primary fw-semibold">
            TESTIMONIALS
          </span>

          <h2 className="display-5 fw-bold mt-2">
            What Our Customers Say
          </h2>

          <p className="text-secondary">
            Real satisfaction comes from quality work and happy customers.
          </p>

        </div>

        <div className="row g-4">

          {reviews.map((review, index) => (

            <div className="col-md-6 col-lg-4" key={index}>

              <div className="review-card bg-white rounded-4 shadow-sm p-4 h-100">

                <div className="text-warning mb-3">
                  ★★★★★
                </div>

                <p className="text-secondary">
                  "{review.review}"
                </p>

                <hr />

                <h6 className="fw-bold mb-1">
                  {review.name}
                </h6>

                <small className="text-primary">
                  {review.service}
                </small>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Reviews;