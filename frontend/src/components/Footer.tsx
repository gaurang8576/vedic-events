const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="section-container py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-serif font-bold gradient-gold mb-4">
              Elegant Events
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Creating magical moments and unforgettable experiences through exceptional event decoration and planning services. Your vision, our expertise.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
                📘
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
                📷
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
                🐦
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
                💼
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <div className="space-y-3">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Services' },
                { id: 'packages', label: 'Packages' },
                { id: 'gallery', label: 'Gallery' },
                { id: 'contact', label: 'Contact' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-primary-foreground/80 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Our Services</h4>
            <div className="space-y-3 text-primary-foreground/80">
              <div>Wedding Planning</div>
              <div>Event Decoration</div>
              <div>Venue Management</div>
              <div>Photography Services</div>
              <div>Catering Coordination</div>
              <div>Custom Packages</div>
            </div>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <div className="text-2xl">📞</div>
              <div>
                <div className="font-medium">Call Us</div>
                <div className="text-primary-foreground/80">+1 (555) 123-4567</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <div className="text-2xl">✉️</div>
              <div>
                <div className="font-medium">Email Us</div>
                <div className="text-primary-foreground/80">hello@elegantevents.com</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <div className="text-2xl">📍</div>
              <div>
                <div className="font-medium">Visit Us</div>
                <div className="text-primary-foreground/80">N-11, Gajanan complex, Shop No-2, TV Centre Rd, Chhatrapati Sambhajinagar, Maharashtra 431001</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-primary-foreground/80 text-center md:text-left">
              © {currentYear} Vedic Events. All rights reserved. Crafted with ❤️ by <a href = "https://github.com/gaurang8576">gaurang jaybhaye </a>for magical moments.
            </div>
            
            <div className="flex space-x-6 text-sm text-primary-foreground/80">
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <button
        onClick={() => scrollToSection('home')}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center text-white shadow-luxury hover:shadow-glow transform hover:scale-110 transition-all duration-300 z-40"
        aria-label="Back to top"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;