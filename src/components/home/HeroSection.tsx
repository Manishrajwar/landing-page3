import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-publishing.jpg";

const HeroSection = () => {
  const highlights = [
    "100% Author Ownership",
    "High Royalty Rates",
    "Global Distribution",
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Publishing hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <div className="animate-fade-in">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/20 text-accent font-medium text-sm mb-6">
              Trusted by 50,000+ Authors Worldwide
            </span>
          </div>

          <h1
            className="heading-display text-primary-foreground mb-6 text-balance animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Self-Publish Your Book with{" "}
            <span className="text-accent">Confidence</span>
          </h1>

          <p
            className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed max-w-2xl animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            From manuscript to marketplace — professional publishing services that
            put authors first. Transparent pricing, quality printing, and global
            distribution.
          </p>

          {/* Highlights */}
          <div
            className="flex flex-wrap gap-4 mb-10 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-primary-foreground/90"
              >
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Link to="/signup">
              <Button size="lg" className="btn-accent border-0 text-lg px-8 py-6 group">
                Publish Your Book
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                Learn How It Works
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-primary-foreground/20 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-accent">
                50K+
              </div>
              <div className="text-primary-foreground/70 text-sm mt-1">
                Books Published
              </div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-accent">
                100+
              </div>
              <div className="text-primary-foreground/70 text-sm mt-1">
                Countries Reached
              </div>
            </div>
            <div>
              <div className="font-display text-3xl md:text-4xl font-bold text-accent">
                98%
              </div>
              <div className="text-primary-foreground/70 text-sm mt-1">
                Author Satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
