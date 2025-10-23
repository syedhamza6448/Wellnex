import { Button } from "../components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
        <img 
          src={heroBg} 
          alt="Wellness Technology Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div>
          <div data-aos="fade-down" data-aos-duration="1500" data-aos-delay="1000" className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Where Wellness Meets What's Next</span>
          </div>
          
          <h1 data-aos="fade-down" data-aos-duration="1500" className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-primary via-purple-500 to-secondary bg-clip-text text-transparent">
              Wellness, Reimagined
            </span>
            <br />
            <span className="text-foreground">for the Next Generation</span>
          </h1>
          
          <p data-aos="fade-down" data-aos-duration="1500" className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            A unified digital ecosystem empowering individuals, gyms, and wellness providers through cutting-edge HealthTech and fitness innovation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="gradient-primary text-white shadow-glow hover:shadow-lg transition-smooth group px-8 py-6 text-lg"
              data-aos="fade-right" data-aos-duration="1500" data-aos-delay="1000"
            >
              Join the Movement
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-primary/30 hover:border-primary hover:bg-primary/10 px-8 py-6 text-lg transition-smooth"
              data-aos="fade-left" data-aos-duration="1500" data-aos-delay="1000"
            >
              Explore Our Apps
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full p-1">
          <div className="w-1.5 h-3 bg-primary rounded-full mx-auto animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
