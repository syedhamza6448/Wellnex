import { Button } from "@/components/ui/button";
import { Sparkles, Watch, Apple, BarChart3 } from "lucide-react";

const ComingSoon = () => {
  const upcomingFeatures = [
    {
      icon: Watch,
      title: "Wearable Integration",
      description: "Sync with your favorite fitness trackers and smartwatches"
    },
    {
      icon: Apple,
      title: "Nutrition & Meal Planning",
      description: "AI-powered personalized meal plans and nutrition guidance"
    },
    {
      icon: BarChart3,
      title: "Corporate Wellness Dashboards",
      description: "Enterprise solutions for workplace health and wellness"
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Coming Soon</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What's <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Next</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're building a unified Wellnex Platform that brings together fitness, nutrition, mental health, and diagnostics into a single intelligent dashboard. Whether you're a user, trainer, or clinic—Wellnex will be your digital wellness command center.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {upcomingFeatures.map((feature, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl glass-effect hover:shadow-card transition-smooth group animate-scale-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="gradient-primary text-white shadow-glow hover:shadow-lg transition-smooth px-8 py-6 text-lg"
          >
            Get Early Access
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ComingSoon;
