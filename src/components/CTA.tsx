import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const CTA = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success("Thanks for joining! We'll be in touch soon.", {
        description: `Confirmation sent to ${email}`
      });
      setEmail("");
    } else {
      toast.error("Please enter a valid email address");
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-hero opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.1),transparent_70%)]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-aos="flip-down" data-aos-duration="1500" data-aos-delay="500">
              Be the First to Experience the <br />
              <span className="bg-gradient-to-r from-primary via-purple-500 to-secondary bg-clip-text text-transparent">
                Full Wellnex Platform
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="1000">
              Join our waitlist and get exclusive early access to the unified wellness ecosystem
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-8" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="1000">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-14 text-lg border-2 border-border focus:border-primary rounded-xl"
                  required
                />
              </div>
              <Button 
                type="submit"
                size="lg" 
                className="gradient-primary text-white shadow-glow hover:shadow-lg transition-smooth h-14 px-8 text-lg"
              >
                Join Waitlist
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </form>

            <p className="text-sm text-muted-foreground" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="1000">
              Or <a href="mailto:info@wellnexsystems.com" className="text-primary hover:underline font-medium">contact us directly</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
