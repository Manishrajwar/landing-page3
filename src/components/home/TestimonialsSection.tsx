import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Fiction Author",
      content:
        "AuthorPress made my dream of becoming a published author a reality. The process was seamless, and the quality of my printed books exceeded expectations.",
      rating: 5,
    },
    {
      name: "Dr. James Chen",
      role: "Academic Writer",
      content:
        "As an academic author, I needed precision and professionalism. AuthorPress delivered both with exceptional customer service and transparent pricing.",
      rating: 5,
    },
    {
      name: "Maria Rodriguez",
      role: "Poetry Collection Author",
      content:
        "The cover design team captured the essence of my poetry collection perfectly. I couldn't be happier with the final result and the royalty rates are fantastic.",
      rating: 5,
    },
  ];

  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Success Stories
          </span>
          <h2 className="heading-section text-foreground mb-4">
            What Authors Say
          </h2>
          <p className="text-body text-muted-foreground">
            Don't just take our word for it. Hear from authors who have
            successfully published with AuthorPress.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="card-professional p-8 bg-background relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full gradient-navy flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
