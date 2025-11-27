import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    budget: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsSubmitting(true);
    
  //   // Simulate form submission
  //   await new Promise(resolve => setTimeout(resolve, 2000));
    
  //   // Reset form
  //   setFormData({
  //     name: '',
  //     email: '',
  //     phone: '',
  //     eventType: '',
  //     eventDate: '',
  //     guestCount: '',
  //     budget: '',
  //     message: ''
  //   });
    
  //   setIsSubmitting(false);
  //   alert('Thank you for your inquiry! We will contact you within 24 hours.');
  // };
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch("http://localhost:5000/api/enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        guestCount: formData.guestCount,
        budgetRange: formData.budget,
        vision: formData.message,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to submit form");
    }

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      eventType: "",
      eventDate: "",
      guestCount: "",
      budget: "",
      message: "",
    });

    alert("Your enquiry has been submitted successfully!");
  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  }

  setIsSubmitting(false);
};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6">
            Let's Create Magic Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to start planning your dream event? Get in touch with our team for a personalized consultation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass-card p-8 shadow-luxury">
            <h3 className="text-2xl font-serif font-semibold gradient-text mb-6">
              Send Us a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Event Type *</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="">Select event type</option>
                    <option value="wedding">Wedding</option>
                    <option value="engagement">Engagement</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="birthday">Birthday Party</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Event Date</label>
                  <Input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Guest Count</label>
                  <select
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="">Select guest count</option>
                    <option value="1-50">1-50 guests</option>
                    <option value="51-100">51-100 guests</option>
                    <option value="101-200">101-200 guests</option>
                    <option value="201-300">201-300 guests</option>
                    <option value="300+">300+ guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Budget Range</label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="">Select budget range</option>
                  <option value="under-3k">Under $3,000</option>
                  <option value="3k-6k">$3,000 - $6,000</option>
                  <option value="6k-10k">$6,000 - $10,000</option>
                  <option value="10k-15k">$10,000 - $15,000</option>
                  <option value="15k+">$15,000+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tell us about your vision</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full"
                  placeholder="Describe your dream event, preferred colors, themes, or any special requirements..."
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-hero"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="glass-card p-6 shadow-soft">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center text-white text-xl">
                  📞
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Phone</h4>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  <p className="text-sm text-muted-foreground">Mon-Fri 9AM-6PM</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 shadow-soft">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center text-white text-xl">
                  ✉️
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Email</h4>
                  <p className="text-muted-foreground">hello@elegantevents.com</p>
                  <p className="text-sm text-muted-foreground">We respond within 24 hours</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 shadow-soft">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center text-white text-xl">
                  📍
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Office</h4>
                  <p className="text-muted-foreground">123 Design Avenue</p>
                  <p className="text-muted-foreground">Los Angeles, CA 90210</p>
                </div>
              </div>
            </div>

            {/* Consultation Booking */}
            <div className="bg-gradient-luxury p-6 rounded-xl text-white shadow-luxury">
              <h4 className="text-xl font-serif font-semibold mb-4">
                Book a Free Consultation
              </h4>
              <p className="mb-4 opacity-90">
                Schedule a personal meeting to discuss your event vision and get a custom quote.
              </p>
              <Button className="bg-white text-primary hover:bg-white/90 w-full">
                Schedule Consultation
              </Button>
            </div>

            {/* Social Media */}
            <div className="glass-card p-6 shadow-soft">
              <h4 className="font-semibold mb-4">Follow Our Work</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-white hover:shadow-glow transition-all duration-300">
                  📘
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center text-white hover:shadow-glow transition-all duration-300">
                  📷
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-luxury rounded-lg flex items-center justify-center text-white hover:shadow-glow transition-all duration-300">
                  🐦
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-white hover:shadow-glow transition-all duration-300">
                  💼
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;