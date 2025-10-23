import { Heart, Zap, Users, Shield } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Human-Centered",
      description: "Technology that adapts to you, not the other way around"
    },
    {
      icon: Zap,
      title: "Intelligent",
      description: "AI-powered insights that evolve with your journey"
    },
    {
      icon: Users,
      title: "Connected",
      description: "Building communities around wellness and growth"
    },
    {
      icon: Shield,
      title: "Trustworthy",
      description: "Privacy-first and secure by design"
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-aos="zoom-in-down" data-aos-duration="1500">
            Where Wellness Meets <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">What's Next</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="500">
            At Wellnex Systems, we believe the future of health and fitness lies in intelligent, integrated, and deeply human-centered technology. Born from the fusion of "Wellness" and "Next," our platform is designed to elevate how people connect with their bodies, minds, and communities—anytime, anywhere.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl glass-effect hover:shadow-card transition-smooth group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-aos="zoom-in-down" data-aos-duration="1500"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-2xl font-semibold italic text-foreground"  data-aos="zoom-in-up" data-aos-duration="1000">
            "We're not just building apps. We're building a movement."
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
