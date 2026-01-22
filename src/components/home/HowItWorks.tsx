import { FileText, Rocket, ShoppingBag } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: FileText,
      step: "01",
      title: "Upload Your Manuscript",
      description:
        "Submit your manuscript in any format. Our team reviews and prepares it for professional publishing with expert formatting and layout.",
    },
    {
      icon: Rocket,
      step: "02",
      title: "Design & Publish",
      description:
        "Choose from our publishing packages. Get a stunning cover design, ISBN allocation, and professional interior formatting.",
    },
    {
      icon: ShoppingBag,
      step: "03",
      title: "Print & Sell Worldwide",
      description:
        "Your book goes live on major platforms. Print on demand, global distribution, and royalty payments directly to you.",
    },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-cream">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Simple Process
          </span>
          <h2 className="heading-section text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-body text-muted-foreground">
            Getting your book published has never been easier. Follow our
            streamlined three-step process to bring your story to readers
            worldwide.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.step}
              className="relative group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent z-0" />
              )}

              <div className="card-professional p-8 h-full relative z-10 bg-background group-hover:-translate-y-1 transition-transform duration-300">
                {/* Step Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl gradient-navy flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <span className="font-display text-4xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
