import { Layers, Brain, TrendingUp, Cloud } from "lucide-react";

const WhyWellnex = () => {
  const features = [
    {
      icon: Layers,
      title: "Integrated Wellness",
      description: "Physical, mental, and emotional health in one ecosystem",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Brain,
      title: "AI-Driven Personalization",
      description: "Smart recommendations tailored to your goals",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: TrendingUp,
      title: "Scalable for Providers",
      description: "From boutique studios to national gym chains",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Cloud,
      title: "Built for the Future",
      description: "Cloud-native, mobile-first, and privacy-conscious",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-aos="zoom-in-down" data-aos-duration="1500">
            Why Choose <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Wellnex?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="500">
            A complete wellness platform designed for the modern world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-aos="zoom-in-down" data-aos-duration="1500"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 rounded-2xl transition-smooth"></div>
              <div className="relative p-8 rounded-2xl glass-effect hover:shadow-card transition-smooth h-full">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth shadow-glow`}>
                  <feature.icon className="w-8 h-8 text-white"/>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWellnex;
