import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah & Michael Johnson',
      event: 'Wedding Ceremony',
      rating: 5,
      text: 'Elegant Events transformed our wedding day into a fairy tale! The attention to detail was incredible, and every decoration was exactly as we envisioned. Our guests are still talking about how beautiful everything looked.',
      location: 'Beverly Hills, CA',
      image: '👰'
    },
    {
      id: 2,
      name: 'Emily Rodriguez',
      event: 'Corporate Gala',
      rating: 5,
      text: 'Professional, creative, and absolutely stunning results! They managed our corporate gala with such precision and style. The venue looked magnificent and our clients were thoroughly impressed.',
      location: 'New York, NY',
      image: '💼'
    },
    {
      id: 3,
      name: 'David & Amanda Chen',
      event: 'Anniversary Celebration',
      rating: 5,
      text: 'Working with Elegant Events was the best decision we made for our 25th anniversary. They created such a romantic and elegant atmosphere. Every detail was perfect and the memories will last forever.',
      location: 'San Francisco, CA',
      image: '💑'
    },
    {
      id: 4,
      name: 'Jessica Williams',
      event: 'Birthday Party',
      rating: 5,
      text: 'They made my dream birthday party come true! The decorations were vibrant, creative, and exactly what I wanted. The team was professional and handled everything seamlessly.',
      location: 'Miami, FL',
      image: '🎉'
    },
    {
      id: 5,
      name: 'Robert & Lisa Martinez',
      event: 'Destination Wedding',
      rating: 5,
      text: 'Our destination wedding in Tuscany was absolutely magical thanks to Elegant Events. They coordinated everything perfectly despite the distance and created the most beautiful ceremony setup.',
      location: 'Tuscany, Italy',
      image: '🌍'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-2xl ${
          index < rating ? 'text-gold' : 'text-gray-300'
        }`}
      >
        ⭐
      </span>
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-subtle">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Read the heartfelt testimonials from couples and clients who trusted us with their special moments
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="glass-card p-8 md:p-12 text-center shadow-luxury">
            <div className="text-6xl mb-6">{testimonials[currentTestimonial].image}</div>
            
            <div className="flex justify-center mb-6">
              {renderStars(testimonials[currentTestimonial].rating)}
            </div>

            <blockquote className="text-xl md:text-2xl text-muted-foreground italic mb-8 leading-relaxed">
              "{testimonials[currentTestimonial].text}"
            </blockquote>

            <div>
              <div className="text-xl font-serif font-semibold gradient-text mb-2">
                {testimonials[currentTestimonial].name}
              </div>
              <div className="text-muted-foreground mb-1">
                {testimonials[currentTestimonial].event}
              </div>
              <div className="text-sm text-muted-foreground">
                📍 {testimonials[currentTestimonial].location}
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-gradient-primary scale-125'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Review Summary */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text mb-2">500+</div>
            <div className="text-muted-foreground">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text mb-2 flex items-center justify-center">
              5.0 <span className="text-gold text-2xl ml-2">⭐</span>
            </div>
            <div className="text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text mb-2">100%</div>
            <div className="text-muted-foreground">Satisfaction Rate</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-accent p-8 rounded-2xl text-white shadow-luxury max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Ready to Create Your Own Success Story?
            </h3>
            <p className="mb-6 opacity-90">
              Join hundreds of satisfied clients who trusted us with their most important celebrations
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-accent px-8 py-3 rounded-full font-semibold hover:shadow-glow transform hover:scale-105 transition-all duration-300"
            >
              Start Planning Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;