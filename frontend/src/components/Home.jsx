import React, { useState, useEffect, useRef } from 'react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Search, 
  Star, 
  Wifi, 
  Coffee, 
  Car, 
  Shield,
  Sparkles,
  BedDouble,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Play,
  Menu,
  X
} from 'lucide-react';

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [bookingData, setBookingData] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 2
  });

  // Intersection Observer for scroll animations
  const observerRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer setup
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const heroImages = [
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
  ];

  const featuredRooms = [
    {
      id: 1,
      name: 'Presidential Suite',
      price: 899,
      originalPrice: 1199,
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Ocean View', 'Private Balcony', 'Butler Service', 'Jacuzzi'],
      size: '85 m²',
      beds: 'King Bed + Sofa Bed'
    },
    {
      id: 2,
      name: 'Executive Suite',
      price: 549,
      originalPrice: 699,
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['City View', 'Work Desk', 'Mini Bar', 'Rain Shower'],
      size: '55 m²',
      beds: 'Queen Bed'
    },
    {
      id: 3,
      name: 'Deluxe Room',
      price: 299,
      originalPrice: 399,
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Garden View', 'Free WiFi', 'Coffee Machine', 'Smart TV'],
      size: '35 m²',
      beds: 'Double Bed'
    }
  ];

  const amenities = [
    { icon: BedDouble, title: 'Luxury Comfort', desc: 'Premium Egyptian cotton linens and memory foam mattresses' },
    { icon: Sparkles, title: 'Pristine Clean', desc: 'Advanced sanitization with hospital-grade protocols' },
    { icon: Users, title: 'Concierge 24/7', desc: 'Personalized service around the clock' },
    { icon: DollarSign, title: 'Best Rate Guarantee', desc: 'Price match promise with exclusive perks' }
  ];

  const testimonials = [
    {
      name: 'Alexandra Chen',
      role: 'Business Executive',
      rating: 5,
      comment: 'The attention to detail is extraordinary. From the moment I arrived, every aspect exceeded my expectations.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Marcus Johnson',
      role: 'Travel Blogger',
      rating: 5,
      comment: 'A perfect blend of modern luxury and timeless elegance. The service is simply unmatched.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Sofia Rodriguez',
      role: 'Event Planner',
      rating: 5,
      comment: 'Outstanding venue with impeccable service. Made our corporate event absolutely memorable.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ];

  const updateBookingData = (field, value) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-100' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center group cursor-pointer">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              </div>
              <span className={`ml-3 text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent transition-colors duration-300 ${
                !isScrolled ? 'text-white' : ''
              }`}>
                LuxuryStay
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {['Rooms', 'Dining', 'Spa', 'Events', 'About'].map((item, index) => (
                <a
                  key={item}
                  href="#"
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 group ${
                    isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-200'
                  }`}
                >
                  {item}
                  <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
                  <div className="flex items-center space-x-4">
                    {/* Sign In Link */}
                    <a
                    href="#"
                    className={`hidden sm:inline-block px-6 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 border border-transparent ${
                      isScrolled
                      ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                      : 'text-white hover:text-blue-200 hover:bg-white/10'
                    } shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400`}
                    style={{
                      letterSpacing: '0.03em',
                      boxShadow: isScrolled
                      ? '0 2px 8px 0 rgba(60, 80, 180, 0.08)'
                      : '0 2px 8px 0 rgba(255,255,255,0.08)'
                    }}
                    >
                    Sign In
                    </a>
                    {/* Book Now Link */}
                    <a
                    href="/form"
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-xl shadow-lg hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 border border-transparent focus:outline-none focus:ring-2 focus:ring-purple-400"
                    style={{
                      letterSpacing: '0.03em',
                      backgroundImage:
                      'linear-gradient(90deg, #2563eb 0%, #9333ea 100%)',
                      boxShadow:
                      '0 4px 16px 0 rgba(80, 60, 180, 0.15), 0 1.5px 6px 0 rgba(80, 60, 180, 0.10)'
                    }}
                    >
                    Book Now
                    </a>
                    
                    {/* Mobile Menu Button */}
                    <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                  </div>
                  </div>
                </div>

                {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden bg-white/95 backdrop-blur-xl border-t border-gray-100`}>
          <div className="px-4 py-6 space-y-4">
            {['Rooms', 'Dining', 'Spa', 'Events', 'About'].map((item) => (
              <a key={item} href="#" className="block px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Slideshow */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-2000 ${
                index === currentSlide 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-110'
              }`}
            >
              <img
                src={image}
                alt={`Luxury Hotel ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
            </div>
          ))}
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400/30 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-purple-400/20 rounded-full animate-pulse delay-2000"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                <span className="block opacity-0 animate-fade-in-up">Redefine</span>
                <span className="block opacity-0 animate-fade-in-up delay-300 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Luxury
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto opacity-0 animate-fade-in-up delay-600">
                Experience unparalleled elegance where every detail is crafted for perfection
              </p>
            </div>

            {/* Booking Card */}
            <div className="opacity-0 animate-fade-in-up delay-900">
              <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 shadow-2xl max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Location */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-medium text-white/90">
                      <MapPin className="w-4 h-4 mr-2" />
                      Destination
                    </label>
                    <input
                      type="text"
                      placeholder="Where to?"
                      value={bookingData.location}
                      onChange={(e) => updateBookingData('location', e.target.value)}
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 backdrop-blur-sm focus:bg-white/30 focus:border-blue-400 transition-all duration-300"
                    />
                  </div>

                  {/* Check-in */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-medium text-white/90">
                      <Calendar className="w-4 h-4 mr-2" />
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={bookingData.checkIn}
                      onChange={(e) => updateBookingData('checkIn', e.target.value)}
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white backdrop-blur-sm focus:bg-white/30 focus:border-blue-400 transition-all duration-300"
                    />
                  </div>

                  {/* Check-out */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-medium text-white/90">
                      <Calendar className="w-4 h-4 mr-2" />
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={bookingData.checkOut}
                      onChange={(e) => updateBookingData('checkOut', e.target.value)}
                      className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white backdrop-blur-sm focus:bg-white/30 focus:border-blue-400 transition-all duration-300"
                    />
                  </div>

                  {/* Guests */}
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-medium text-white/90">
                      <Users className="w-4 h-4 mr-2" />
                      Guests
                    </label>
                    <div className="flex items-center bg-white/20 border border-white/30 rounded-xl backdrop-blur-sm">
                      <button
                        onClick={() => updateBookingData('guests', Math.max(1, bookingData.guests - 1))}
                        className="p-3 text-white hover:bg-white/10 transition-colors duration-300 rounded-l-xl"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="flex-1 text-center py-3 text-white font-medium">
                        {bookingData.guests} {bookingData.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                      <button
                        onClick={() => updateBookingData('guests', bookingData.guests + 1)}
                        className="p-3 text-white hover:bg-white/10 transition-colors duration-300 rounded-r-xl"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-blue-500/25 transform hover:scale-[1.02] transition-all duration-300">
                  <Search className="w-5 h-5" />
                  <span>Find Perfect Stay</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white w-8' 
                  : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Rooms */}
      <section id="rooms" data-animate className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            visibleSections.has('rooms') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Signature Suites
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our collection of meticulously designed accommodations, each offering a unique perspective on luxury
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room, index) => (
              <div
                key={room.id}
                className={`group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 transform ${
                  visibleSections.has('rooms')
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      <span className="text-xs line-through opacity-75 mr-2">${room.originalPrice}</span>
                      ${room.price}/night
                    </div>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300">
                      <Play className="w-6 h-6 text-white ml-1" />
                    </button>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{room.name}</h3>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <p className="text-gray-600 flex items-center">
                      <BedDouble className="w-4 h-4 mr-2" />
                      {room.beds} • {room.size}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {room.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full text-sm font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-gray-900 to-gray-700 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300">
                    Reserve Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="amenities" data-animate className="py-24 bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            visibleSections.has('amenities') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Uncompromising Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every aspect of your stay is designed to exceed expectations and create lasting memories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => {
              const IconComponent = amenity.icon;
              return (
                <div
                  key={index}
                  className={`group text-center p-8 rounded-3xl bg-white/60 backdrop-blur-sm hover:bg-white hover:shadow-xl transition-all duration-700 transform ${
                    visibleSections.has('amenities')
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="relative mb-6 mx-auto w-20 h-20">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl transform group-hover:rotate-6 transition-transform duration-300"></div>
                    <div className="relative bg-white rounded-2xl w-full h-full flex items-center justify-center shadow-lg">
                      <IconComponent className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{amenity.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{amenity.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" data-animate className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${
            visibleSections.has('testimonials') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Guest Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what makes our guests return time and time again
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-700 transform ${
                  visibleSections.has('testimonials')
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4 ring-4 ring-blue-100"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    <div className="flex text-yellow-400 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <blockquote className="text-gray-700 italic leading-relaxed">
                  "{testimonial.comment}"
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
<footer className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 text-white py-20">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      {/* Brand */}
      <div className="lg:col-span-2">
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold">LuxuryStay</span>
        </div>
        <p className="text-gray-300 mb-8 text-lg leading-relaxed max-w-md">
          Redefining hospitality through exceptional experiences, where every moment is crafted to perfection.
        </p>
        <div className="flex space-x-6">
          {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
            <a
              key={social}
              href="#"
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all duration-300"
            >
              <span className="sr-only">{social}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-xl font-bold mb-6">Explore</h3>
        <ul className="space-y-4">
          {['Luxury Suites', 'Fine Dining', 'Spa & Wellness', 'Events', 'Concierge'].map((link) => (
            <li key={link}>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center group">
                <ChevronRight className="w-4 h-4 mr-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Services */}
      <div>
        <h3 className="text-xl font-bold mb-6">Services</h3>
        <ul className="space-y-4">
          {['24/7 Room Service', 'Valet Parking', 'Airport Transfer', 'Business Center', 'Fitness Center', 'Pet Services'].map((service) => (
            <li key={service}>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center group">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3 transform group-hover:scale-150 transition-transform duration-300"></div>
                {service}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 className="text-xl font-bold mb-6">Get in Touch</h3>
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-start group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">Address</p>
                <p className="text-gray-300">123 Luxury Boulevard</p>
                <p className="text-gray-300">Manhattan, NY 10001</p>
              </div>
            </div>

            <div className="flex items-center group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">Phone</p>
                <p className="text-gray-300">+1 (555) LUXURY-1</p>
              </div>
            </div>

            <div className="flex items-center group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <Coffee className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">Email</p>
                <p className="text-gray-300">hello@luxurystay.com</p>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h4 className="text-white font-semibold mb-3">Stay Updated</h4>
            <p className="text-gray-300 text-sm mb-4">Get exclusive offers and updates</p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 text-sm focus:bg-white/30 focus:border-blue-400 transition-all duration-300"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                <span className="text-sm font-medium">Join</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-gray-700/50 mt-16 pt-10">
      <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
        {/* Copyright */}
        <div className="text-center lg:text-left">
          <p className="text-gray-400 text-sm">
            © 2024 LuxuryStay Hotels & Resorts. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-1">
            Crafted with excellence in New York
          </p>
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center lg:justify-end space-x-6 text-sm">
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
            Privacy Policy
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
            Terms of Service
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
            Cookie Policy
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
            Accessibility
          </a>
        </div>

        {/* Awards & Certifications */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
              <Star className="w-4 h-4 text-white fill-current" />
            </div>
            <span className="text-gray-400 text-xs">5-Star Rated</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-gray-400 text-xs">Certified Safe</span>
          </div>
        </div>
      </div>

      {/* Bottom Decorative Element */}
      <div className="mt-8 flex justify-center">
        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 rounded-full opacity-50"></div>
      </div>
    </div>
  </div>
</footer>
    </div>
  );
};

export default Home;
                  