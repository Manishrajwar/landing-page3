import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl gradient-navy p-12 md:p-16 lg:p-20">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-40 h-40 border border-primary-foreground rounded-full" />
            <div className="absolute bottom-10 right-10 w-60 h-60 border border-primary-foreground rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-primary-foreground rounded-full" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-2xl bg-accent mx-auto flex items-center justify-center mb-8">
              <BookOpen className="w-8 h-8 text-accent-foreground" />
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Share Your Story with the World?
            </h2>

            <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
              Join 50,000+ authors who have successfully published with
              AuthorPress. Start your publishing journey today with our easy-to-use
              platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button
                  size="lg"
                  className="btn-accent border-0 text-lg px-10 py-6 group"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="#services">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-6 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  Explore Services
                </Button>
              </a>
            </div>

            <p className="text-primary-foreground/60 text-sm mt-8">
              No credit card required • Free consultation • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
