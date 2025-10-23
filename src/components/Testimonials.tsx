import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ayesha R.",
      location: "Karachi",
      quote: "SoulWhispers helped me find calm in chaos. It's like therapy in my pocket.",
      rating: 5,
      app: "SoulWhispers"
    },
    {
      name: "Imran M.",
      location: "Gym Owner, Lahore",
      quote: "GymKey has transformed how I manage my gym. My members love the convenience.",
      rating: 5,
      app: "GymKey"
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4"  data-aos="zoom-in-down" data-aos-duration="1500">
            What Our Users <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Say</span>
          </h2>
          <p className="text-xl text-muted-foreground" data-aos="fade-down" data-aos-duration="1500" data-aos-delay="500">Real stories from real people</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto" data-aos="fade-down" data-aos-duration="1500">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl glass-effect hover:shadow-card transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <Quote className="w-10 h-10 text-primary/30 mb-4" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-lg text-foreground mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center justify-between border-t border-border pt-4">
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {testimonial.app}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
