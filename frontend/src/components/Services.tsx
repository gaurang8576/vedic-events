import serviceWedding from '@/assets/service-wedding.jpg';
import serviceEvents from '@/assets/service-events.jpg';
import servicePhotography from '@/assets/service-photography.jpg';

const Services = () => {
  const services = [
    {
      title: 'Professional Wedding Values',
      description: 'Creating unforgettable wedding experiences with attention to every detail',
      icon: '💒',
      image: serviceWedding
    },
    {
      title: 'Destination & Venues',
      description: 'Expert venue selection and destination wedding planning services',
      icon: '🏰',
      image: serviceEvents
    },
    {
      title: 'Hospitality & Logistics',
      description: 'Seamless coordination and guest experience management',
      icon: '🎭',
      image: servicePhotography
    },
    {
      title: 'Entertainment',
      description: 'Curated entertainment options to make your event memorable',
      icon: '🎪',
      image: serviceWedding
    },
    {
      title: 'Wedding Hampers & Gifts',
      description: 'Personalized gift arrangements and elegant wedding favors',
      icon: '🎁',
      image: serviceEvents
    },
    {
      title: 'Food & Beverages',
      description: 'Exquisite catering and beverage services for all occasions',
      icon: '🍾',
      image: servicePhotography
    },
    {
      title: 'Branding & Communication',
      description: 'Custom branding and invitation design services',
      icon: '📋',
      image: serviceWedding
    },
    {
      title: 'Bride and Groom Entry',
      description: 'Spectacular entrance arrangements for the special couple',
      icon: '✨',
      image: serviceEvents
    },
    {
      title: 'Vendor Management',
      description: 'Comprehensive coordination with trusted vendor networks',
      icon: '🤝',
      image: servicePhotography
    },
    {
      title: 'Makeup Artist',
      description: 'Professional makeup and beauty services for your special day',
      icon: '💄',
      image: serviceWedding
    },
    {
      title: 'Wedding Choreography',
      description: 'Custom dance choreography and performance coordination',
      icon: '💃',
      image: serviceEvents
    },
    {
      title: 'Wedding Management',
      description: 'Complete wedding planning and day-of coordination',
      icon: '📅',
      image: servicePhotography
    },
    {
      title: 'Wedding Planning',
      description: 'Full-service wedding planning from concept to execution',
      icon: '💍',
      image: serviceWedding
    },
    {
      title: 'Photography & Videography',
      description: 'Professional photography and videography services',
      icon: '📸',
      image: serviceEvents
    },
    {
      title: 'Decor',
      description: 'Stunning decoration designs tailored to your vision',
      icon: '🌸',
      image: servicePhotography
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6">
            Our Premium Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From intimate ceremonies to grand celebrations, we offer comprehensive services to make your special day perfect
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="glass-card group hover:shadow-luxury transition-all duration-500 overflow-hidden"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute top-4 right-4 text-3xl bg-white/90 w-12 h-12 rounded-full flex items-center justify-center">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-luxury p-8 rounded-2xl text-white shadow-luxury max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Ready to Plan Your Dream Event?
            </h3>
            <p className="mb-6 opacity-90">
              Let our experienced team bring your vision to life with our comprehensive service offerings
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:shadow-glow transform hover:scale-105 transition-all duration-300"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;