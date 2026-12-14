import { Scale, Building, Users, FileText, Shield, Briefcase } from "lucide-react";

const practiceAreas = [
  {
    icon: Scale,
    title: "Civil Litigation",
    description:
      "Civil suits, recovery proceedings, injunctions, partition suits, contractual disputes, and civil appeals before District Courts and the High Court.",
  },
  {
    icon: Building,
    title: "Corporate & Commercial Law",
    description:
      "Company compliance, commercial agreements, contractual drafting, and commercial dispute proceedings.",
  },
  {
    icon: Users,
    title: "Family & Matrimonial Law",
    description:
      "Matters relating to divorce, maintenance, child custody, restitution of conjugal rights, domestic violence proceedings, and family settlements.",
  },
  {
    icon: FileText,
    title: "Property & Real Estate",
    description:
      "Title verification, drafting and registration of sale deeds, lease deeds, wills, succession matters, and property-related litigation.",
  },
  {
    icon: Shield,
    title: "Criminal Defence",
    description:
      "Bail applications, trial proceedings, quashing petitions, complaints under Section 138 of the Negotiable Instruments Act, and criminal appeals.",
  },
  {
    icon: Briefcase,
    title: "Employment & Service Law",
    description:
      "Employment contracts, workplace compliance, service disputes, and representation before labour courts and tribunals.",
  },
];

const PracticeAreas = () => {
  return (
    <section id="practice" className="py-20 lg:py-32 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 bg-navy/10 rounded-full mb-4">
            <span className="text-navy text-sm font-medium tracking-wider uppercase">
              Areas of Practice
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-6">
            Practice <span className="text-gold">Areas</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Factual overview of the areas in which the chamber appears before
            District Courts, Tribunals, and the High Court of Delhi.
          </p>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceAreas.map((area, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-gold/20"
            >
              <div className="w-14 h-14 bg-navy/5 group-hover:bg-gold/10 rounded-xl flex items-center justify-center mb-6 transition-colors">
                <area.icon className="h-7 w-7 text-navy group-hover:text-gold transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {area.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
