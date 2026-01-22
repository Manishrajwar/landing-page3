import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import servicePrinting from "@/assets/service-printing.jpg";
import serviceDesign from "@/assets/service-design.jpg";
import serviceEbook from "@/assets/service-ebook.jpg";

const ServicesSection = () => {
  const services = [
    {
      image: servicePrinting,
      title: "Book Printing",
      description:
        "Premium quality printing with multiple binding options. From paperback to hardcover, we deliver books that look and feel professional.",
      features: ["Print on Demand", "Bulk Printing", "Multiple Sizes"],
    },
    {
      image: serviceDesign,
      title: "Cover Design",
      description:
        "Eye-catching cover designs that sell. Our professional designers create covers that capture your book's essence and attract readers.",
      features: ["Custom Designs", "Revisions Included", "Print-Ready Files"],
    },
    {
      image: serviceEbook,
      title: "eBook Publishing",
      description:
        "Reach digital readers worldwide. We convert and distribute your eBook across all major platforms including Kindle, Apple Books, and more.",
      features: ["Multi-Format", "Global Distribution", "DRM Protection"],
    },
  ];

  const additionalServices = [
    {
      title: "ISBN Allocation",
      description: "Official ISBN registration for your book's unique identity.",
    },
    {
      title: "Editing & Proofreading",
      description: "Professional editors to polish your manuscript to perfection.",
    },
    {
      title: "Marketing Support",
      description: "Promotional tools and strategies to reach your target audience.",
    },
    {
      title: "Author Website",
      description: "Build your author brand with a professional web presence.",
    },
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            What We Offer
          </span>
          <h2 className="heading-section text-foreground mb-4">
            Publishing Services
          </h2>
          <p className="text-body text-muted-foreground">
            Comprehensive publishing solutions tailored to your needs. From
            manuscript to marketplace, we handle every aspect of your publishing
            journey.
          </p>
        </div>

        {/* Main Services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card-professional overflow-hidden group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="bg-cream rounded-2xl p-8 md:p-12">
          <h3 className="font-display text-2xl font-semibold text-foreground mb-8 text-center">
            Additional Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service) => (
              <div
                key={service.title}
                className="bg-background rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h4 className="font-semibold text-foreground mb-2">
                  {service.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button className="btn-primary group">
              View All Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
