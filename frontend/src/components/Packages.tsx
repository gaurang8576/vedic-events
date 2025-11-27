import { Button } from '@/components/ui/button';

const Packages = () => {
  const packages = [
    {
      name: 'Simple Package',
      price: '$2,999',
      description: 'Perfect for intimate celebrations',
      features: [
        'Basic decoration setup',
        'Floral arrangements',
        'Table settings for 50 guests',
        'Basic lighting',
        '4-hour event coordination',
        'Setup and cleanup'
      ],
      popular: false,
      gradient: 'from-accent to-accent-light'
    },
    {
      name: 'Premium Package',
      price: '$5,999',
      description: 'Comprehensive luxury experience',
      features: [
        'Complete venue transformation',
        'Premium floral designs',
        'Luxury table settings for 150 guests',
        'Professional lighting design',
        'Full-day event coordination',
        'Bridal room decoration',
        'Photo booth setup',
        'Guest welcome arrangements',
        'Setup and cleanup'
      ],
      popular: true,
      gradient: 'from-primary to-primary-glow'
    },
    {
      name: 'Custom Package',
      price: 'Quote',
      description: 'Tailored to your unique vision',
      features: [
        'Unlimited customization',
        'Personal design consultation',
        'Premium vendor network',
        'Unlimited guest capacity',
        'Multi-day event coordination',
        'Destination wedding support',
        'VIP concierge service',
        'Complete event management',
        'Custom add-ons available'
      ],
      popular: false,
      gradient: 'from-gold to-gold-light'
    }
  ];

  return (
    <section id="packages" className="py-20 bg-gradient-subtle">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6">
            Choose Your Perfect Package
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Select from our carefully crafted packages or create a custom solution that perfectly fits your needs
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={pkg.name}
              className={`relative glass-card p-8 hover:shadow-luxury transition-all duration-500 group ${
                pkg.popular ? 'ring-2 ring-primary ring-opacity-50 scale-105' : ''
              }`}
              style={{
                animationDelay: `${index * 0.2}s`
              }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-primary text-white px-6 py-2 rounded-full text-sm font-semibold shadow-glow">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-serif font-bold mb-2">{pkg.name}</h3>
                <div className={`text-4xl font-bold bg-gradient-to-r ${pkg.gradient} bg-clip-text text-transparent mb-2`}>
                  {pkg.price}
                </div>
                <p className="text-muted-foreground">{pkg.description}</p>
              </div>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${pkg.gradient} flex-shrink-0 mt-0.5 flex items-center justify-center`}>
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full bg-gradient-to-r ${pkg.gradient} text-white hover:shadow-glow transform hover:scale-105 transition-all duration-300 py-3 rounded-lg font-semibold`}
              >
                {pkg.name === 'Custom Package' ? 'Get Custom Quote' : 'Choose Package'}
              </Button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto shadow-soft">
            <h3 className="text-2xl font-serif font-semibold gradient-text mb-4">
              All Packages Include
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-muted-foreground">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🎨</div>
                <span>Professional Design Consultation</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-2xl">📞</div>
                <span>24/7 Event Day Support</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-2xl">✨</div>
                <span>Quality Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Packages;