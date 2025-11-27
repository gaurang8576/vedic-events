import { getYearsExperience } from "@/lib/getYearsExperience";

const About = () => {
  const yearsExperience = getYearsExperience(2024);
  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6">
                About Vedic Events
                </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With over a decade of experience in creating magical moments, we specialize in transforming your special occasions into unforgettable experiences. Our team of creative professionals brings passion, expertise, and attention to detail to every event.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🎨</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Creative Excellence</h3>
                  <p className="text-muted-foreground">
                    Our innovative designs and creative vision bring your dreams to life with artistic flair and sophistication.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">⭐</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
                  <p className="text-muted-foreground">
                    We use only the finest materials and work with trusted vendors to ensure every detail meets our high standards.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🤝</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Personal Service</h3>
                  <p className="text-muted-foreground">
                    From concept to completion, we work closely with you to ensure your vision becomes reality.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="glass-card p-6 text-center group hover:shadow-luxury transition-all duration-300">
              <div className="text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                {yearsExperience}+
              </div>
              <div className="text-muted-foreground font-medium">Years Experience</div>
            </div>

            <div className="glass-card p-6 text-center group hover:shadow-luxury transition-all duration-300">
              <div className="text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                500+
              </div>
              <div className="text-muted-foreground font-medium">Happy Couples</div>
            </div>

            <div className="glass-card p-6 text-center group hover:shadow-luxury transition-all duration-300">
              <div className="text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                200+
              </div>
              <div className="text-muted-foreground font-medium">Events Decorated</div>
            </div>

            <div className="glass-card p-6 text-center group hover:shadow-luxury transition-all duration-300">
              <div className="text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                100%
              </div>
              <div className="text-muted-foreground font-medium">Satisfaction Rate</div>
            </div>

            {/* Mission Statement */}
            <div className="col-span-2 glass-card p-8 text-center">
              <h4 className="text-2xl font-serif font-semibold gradient-gold mb-4">Our Mission</h4>
              <p className="text-muted-foreground italic">
                "To create extraordinary moments that celebrate love, joy, and life's most precious milestones through exceptional design and flawless execution."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;