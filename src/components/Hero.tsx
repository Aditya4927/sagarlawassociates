import { Button } from "@/components/ui/button";
import { ArrowRight, Scale, MapPin, Clock } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPractice = () => {
    document.getElementById("practice")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-gradient overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a962' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/80" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-20 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6 animate-fade-up">
              <Scale className="h-4 w-4 text-gold" />
              <span className="text-gold text-sm font-medium">
                Established 1999 &bull; Tis Hazari District Court, Delhi
              </span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-cream leading-tight mb-6 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              Sagar{" "}
              <span className="text-gradient-gold">Law Associates</span>
            </h1>

            <p
              className="text-lg text-cream/70 mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Advocates and legal practitioners based at Chamber No. C-114, Tis
              Hazari District Court, Delhi, handling civil, criminal, family,
              property, corporate, and employment matters.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              <Button
                variant="gold"
                size="xl"
                className="group"
                onClick={scrollToPractice}
              >
                Areas of Practice
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="goldOutline"
                size="xl"
                onClick={scrollToContact}
              >
                Chamber Contact
              </Button>
            </div>
          </div>

          {/* Factual Chamber Particulars */}
          <div className="hidden lg:flex flex-col gap-6">
            <div className="bg-cream/5 backdrop-blur-sm border border-cream/10 rounded-2xl p-8 animate-scale-in">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/20 rounded-xl">
                  <MapPin className="h-8 w-8 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold text-cream mb-2">
                    Chamber Address
                  </h3>
                  <p className="text-cream/70">
                    Chamber No. C-114, Tis Hazari District Court, Delhi – 110054
                  </p>
                </div>
              </div>
            </div>

            <div
              className="bg-cream/5 backdrop-blur-sm border border-cream/10 rounded-2xl p-8 animate-scale-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/20 rounded-xl">
                  <Scale className="h-8 w-8 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold text-cream mb-2">
                    Courts &amp; Forums
                  </h3>
                  <p className="text-cream/70">
                    Tis Hazari District Courts, District Courts across Delhi,
                    Tribunals, and the High Court of Delhi.
                  </p>
                </div>
              </div>
            </div>

            <div
              className="bg-cream/5 backdrop-blur-sm border border-cream/10 rounded-2xl p-8 animate-scale-in"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/20 rounded-xl">
                  <Clock className="h-8 w-8 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold text-cream mb-2">
                    Chamber Hours
                  </h3>
                  <p className="text-cream/70">
                    Monday – Saturday: 8:00 AM – 7:00 PM
                    <br />
                    Sunday: By Prior Appointment Only
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 50L48 45.7C96 41.3 192 32.7 288 30.2C384 27.7 480 31.3 576 38.8C672 46.3 768 57.7 864 60.2C960 62.7 1056 56.3 1152 51.7C1248 47 1344 44 1392 42.5L1440 41V100H1392C1344 100 1248 100 1152 100C1056 100 960 100 864 100C768 100 672 100 576 100C480 100 384 100 288 100C192 100 96 100 48 100H0V50Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
