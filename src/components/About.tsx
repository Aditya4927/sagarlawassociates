import { Scale, Building2, GraduationCap, FileCheck } from "lucide-react";
import logo from "../assets/logo.png";

const About = () => {
  const credentials = [
    {
      icon: FileCheck,
      label: "State Bar Council",
      value: "Bar Council of Delhi — Enrolment No. [D/207/1997-R]",
    },
    {
      icon: Scale,
      label: "Courts of Practice",
      value:
        "High Court of Delhi, Tis Hazari District Courts, and District Courts & Tribunals in Delhi (in practice since 1997)",
    },
    {
      icon: GraduationCap,
      label: "Qualifications",
      value: "B.A., LL.B. (1994–1997), Faculty of Law, University of Delhi",
    },
    {
      icon: Building2,
      label: "Chamber Location",
      value: "Chamber No. C-114, Tis Hazari District Court, Delhi – 110054",
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-card">
              <div className="aspect-[4/3] bg-navy-light flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto bg-gold/20 rounded-full flex items-center justify-center mb-6 overflow-hidden">
                    <img
                      src={logo}
                      alt="Sagar Law Associates Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-cream/80 text-lg">Sagar Law Associates</p>
                  <p className="text-gold text-sm mt-2">In Practice Since 1997</p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-gold/30 rounded-2xl -z-10" />
          </div>

          {/* Content Side */}
          <div>
            <div className="inline-block px-4 py-1.5 bg-gold/10 rounded-full mb-4">
              <span className="text-gold text-sm font-medium tracking-wider uppercase">
                About the Chamber
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6 leading-tight">
              Chamber Profile &amp;{" "}
              <span className="text-gold">Credentials</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Founded by Advocate Madan Lal Sagar, who has been practising
              before the High Court of Delhi and District Courts since 1997,
              Sagar Law Associates operates from Chamber No. C-114, Tis Hazari
              District Court, Delhi.
            </p>

            <ul className="space-y-4 mb-8">
              {credentials.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={index} className="flex items-start gap-3">
                    <Icon className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
                    <div className="text-sm leading-relaxed">
                      <span className="font-semibold text-foreground">
                        {item.label}:{" "}
                      </span>
                      <span className="text-muted-foreground">
                        {item.value}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="pt-6 border-t border-border">
              <div className="text-2xl font-serif font-bold text-foreground">
                Advocate Madan Lal Sagar
              </div>
              <div className="text-muted-foreground text-sm">
                Founder &bull; Advocate, Bar Council of Delhi
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
