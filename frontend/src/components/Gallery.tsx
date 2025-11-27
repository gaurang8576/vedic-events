import { useState } from 'react';
import serviceWedding from '@/assets/service-wedding.jpg';
import serviceEvents from '@/assets/service-events.jpg';
import servicePhotography from '@/assets/service-photography.jpg';
import heroImage from '@/assets/hero-wedding.jpg';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const galleryItems = [
    {
      id: 1,
      image: heroImage,
      title: 'Luxury Wedding Ceremony',
      category: 'weddings',
      description: 'Elegant purple and gold wedding decoration'
    },
    {
      id: 2,
      image: serviceWedding,
      title: 'Reception Decoration',
      category: 'weddings',
      description: 'Beautiful ceremony setup with floral arrangements'
    },
    {
      id: 3,
      image: serviceEvents,
      title: 'Corporate Event',
      category: 'events',
      description: 'Professional corporate event decoration'
    },
    {
      id: 4,
      image: servicePhotography,
      title: 'Photography Setup',
      category: 'photography',
      description: 'Professional photography backdrop'
    },
    {
      id: 5,
      image: heroImage,
      title: 'Bridal Entry',
      category: 'weddings',
      description: 'Spectacular bride entrance decoration'
    },
    {
      id: 6,
      image: serviceEvents,
      title: 'Table Settings',
      category: 'events',
      description: 'Luxury table decoration with elegant centerpieces'
    },
    {
      id: 7,
      image: serviceWedding,
      title: 'Floral Arrangements',
      category: 'weddings',
      description: 'Premium floral designs and arrangements'
    },
    {
      id: 8,
      image: servicePhotography,
      title: 'Venue Transformation',
      category: 'photography',
      description: 'Complete venue makeover with lighting'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'weddings', label: 'Weddings' },
    { id: 'events', label: 'Events' },
    { id: 'photography', label: 'Photography' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6">
            Our Portfolio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore our stunning collection of decorated events and celebrations that showcase our creativity and attention to detail
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-primary text-white shadow-glow'
                    : 'bg-white/60 text-muted-foreground hover:bg-white/80'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl glass-card hover:shadow-luxury transition-all duration-500"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Overlay Content */}
              <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-white">
                  <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-white/80">{item.description}</p>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary">
                {categories.find(cat => cat.id === item.category)?.label}
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="btn-luxury">
            View Complete Portfolio
          </button>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-luxury p-8 rounded-2xl text-white shadow-luxury">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-white/80">Photos Captured</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-white/80">Venues Decorated</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">1000+</div>
              <div className="text-white/80">Events Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">5★</div>
              <div className="text-white/80">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;