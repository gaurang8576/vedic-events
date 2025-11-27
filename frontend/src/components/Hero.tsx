import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-wedding.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/50 to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-accent rounded-full blur-xl opacity-60 animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-luxury rounded-full blur-2xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Creating
            <span className="block gradient-gold"> Magical Moments</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto font-light">
            Premium wedding and event decoration services that transform your special day into an unforgettable experience
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => scrollToSection('services')}
              className="btn-hero animate-scale-in"
              style={{ animationDelay: '0.5s' }}
            >
              Explore Our Services
            </Button>
            
            <Button
              onClick={() => scrollToSection('gallery')}
              variant="outline"
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 animate-scale-in"
              style={{ animationDelay: '0.7s' }}
            >
              View Gallery
            </Button>
          </div>

          <div className="mt-12 animate-slide-up" style={{ animationDelay: '1s' }}>
            <div className="flex flex-wrap justify-center gap-8 text-white/80">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-gold">500+</div>
                <div className="text-sm">Happy Couples</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-gold">1000+</div>
                <div className="text-sm">Events Decorated</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-gold">5★</div>
                <div className="text-sm">Client Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;