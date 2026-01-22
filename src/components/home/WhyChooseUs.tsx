import {
  DollarSign,
  Shield,
  Globe,
  Award,
  Users,
  HeadphonesIcon,
} from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: DollarSign,
      title: "High Royalty Rates",
      description:
        "Earn up to 80% royalty on every book sold. We believe authors should reap the rewards of their hard work.",
    },
    {
      icon: Shield,
      title: "Transparent Pricing",
      description:
        "No hidden fees or surprise charges. Our pricing is clear, upfront, and designed to fit every budget.",
    },
    {
      icon: Award,
      title: "100% Author Ownership",
      description:
        "You retain full rights to your work. Publish, modify, or withdraw your book anytime — it's your creation.",
    },
    {
      icon: Globe,
      title: "Global Distribution",
      description:
        "Reach readers in 100+ countries through Amazon, Barnes & Noble, and major bookstores worldwide.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description:
        "Work with seasoned publishing professionals who are passionate about bringing your story to life.",
    },
    {
      icon: HeadphonesIcon,
      title: "Dedicated Support",
      description:
        "Get personalized assistance throughout your publishing journey with our responsive support team.",
    },
  ];

  return (
    <section id="why-us" className="section-padding bg-primary">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-accent/20 text-accent font-medium text-sm mb-4">
            Our Promise
          </span>
          <h2 className="heading-section text-primary-foreground mb-4">
            Why Choose AuthorPress
          </h2>
          <p className="text-lg text-primary-foreground/80">
            Join thousands of successful authors who trusted us to bring their
            stories to the world. Here's what sets us apart.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-8 h-full border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-colors duration-300">
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                  <reason.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
