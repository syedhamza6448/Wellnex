import { Button } from "@/components/ui/button";
import { Download, Heart, Activity, Calendar, TrendingUp, Smartphone, CheckCircle } from "lucide-react";
import soulwhispersImg from "@/assets/soulwhispers-app.jpg";
import gymkeyImg from "@/assets/gymkey-app.jpg";

const FlagshipApps = () => {
  const soulwhispersFeatures = [
    { icon: Heart, text: "Telehealth and diagnostics" },
    { icon: Activity, text: "Mood journaling with AI insights" },
    { icon: CheckCircle, text: "Personalized providers" },
    { icon: Calendar, text: "Seamless booking & check-in for consultation sessions" }
  ];

  const gymkeyFeatures = [
    { icon: Smartphone, text: "Seamless check-in at partner gyms" },
    { icon: TrendingUp, text: "Workout tracking and performance analytics" },
    { icon: CheckCircle, text: "Membership management for gym owners" },
    { icon: Calendar, text: "Real-time class schedules and bookings" }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-aos="zoom-in-down" data-aos-duration="1500">
            Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Flagship Apps</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="500">
            Purpose-built solutions for mental wellness and fitness freedom
          </p>
        </div>

        {/* SoulWhispers */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-32">
          <div className="order-2 lg:order-1 animate-fade-in">
            <div className="inline-block px-4 py-2 rounded-full gradient-primary text-white text-sm font-semibold mb-4" data-aos="fade-right" data-aos-duration="1500">
              Mental Wellness
            </div>
            <h3 className="text-4xl font-bold mb-4" data-aos="fade-right" data-aos-duration="1500">SoulWhispers</h3>
            <p className="text-2xl text-muted-foreground mb-6 font-light italic" data-aos="fade-right" data-aos-duration="1500">
              Your Pocket-Sized Wellness Companion
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-aos="fade-right" data-aos-duration="1500">
              SoulWhispers is a mindfulness and emotional wellness app designed to help users reconnect with their inner calm. Through guided meditations, reflective journaling, and AI-powered mood tracking, SoulWhispers nurtures mental clarity and emotional resilience in a fast-paced world.
            </p>
            
            <div className="space-y-4 mb-8" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="500">
              {soulwhispersFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground pt-2">{feature.text}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="gradient-primary text-white shadow-glow hover:shadow-lg transition-smooth" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="700">
              <Download className="mr-2 w-5 h-5" />
              Download SoulWhispers
            </Button>
          </div>

          <div className="order-1 lg:order-2 animate-scale-in" data-aos="fade-left" data-aos-duration="1500" data-aos-delay="500">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-purple-500 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-smooth"></div>
              <img 
                src={soulwhispersImg} 
                alt="SoulWhispers App Interface" 
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* GymKey */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-scale-in" data-aos="fade-right" data-aos-duration="1500" data-aos-delay="500">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-secondary to-blue-500 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-smooth"></div>
              <img 
                src={gymkeyImg} 
                alt="GymKey App Interface" 
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>

          <div className="animate-fade-in">
            <div className="inline-block px-4 py-2 rounded-full gradient-secondary text-white text-sm font-semibold mb-4" data-aos="fade-left" data-aos-duration="1500">
              Fitness Innovation
            </div>
            <h3 className="text-4xl font-bold mb-4" data-aos="fade-left" data-aos-duration="1500">GymKey</h3>
            <p className="text-2xl text-muted-foreground mb-6 font-light italic" data-aos="fade-left" data-aos-duration="1500">
              Smart Access to Fitness, Anytime
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-aos="fade-left" data-aos-duration="1500">
              GymKey is your digital passport to fitness freedom. Whether you're a gym owner or a fitness enthusiast, GymKey connects users with partner gyms, tracks workouts, and simplifies access—all from a single app.
            </p>
            
            <div className="space-y-4 mb-8" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="500">
              {gymkeyFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <span className="text-foreground pt-2">{feature.text}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="gradient-secondary text-white shadow-glow hover:shadow-lg transition-smooth" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="700">
              <Download className="mr-2 w-5 h-5" />
              Explore GymKey
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlagshipApps;
