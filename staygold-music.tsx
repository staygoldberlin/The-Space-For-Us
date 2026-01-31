import React, { useState, useEffect } from 'react';
import { Music, Calendar, Users, Mail, Instagram, Facebook, Menu, X, ChevronDown } from 'lucide-react';

// ==================== EDIT YOUR CONTENT HERE ====================
// Simply update the data below to change your website content

const SITE_DATA = {
  // Hero Section
  hero: {
    title: "STAYGOLD MUSIC",
    subtitle: "Underground Artists",
    tagline: "We make artist bookings and connections"
  },
  
  // About Section
  about: {
    title: "About Us",
    description: "We stick together a bond of great artists, some of them being booked internationally, and some of them having well-known releases, top chart positions, famous references and appearances in movies or on television. We can portray a wide range of music genres and talents.",
    cta: "Join or meet us!"
  },
  
  // Artists (Add/Remove/Edit artists here)
  artists: [
    {
      name: "Artist Name 1",
      genre: "Electronic / Techno",
      image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop",
      description: "International bookings, top chart positions",
      socials: { instagram: "#", spotify: "#" }
    },
    {
      name: "Artist Name 2",
      genre: "House / Deep House",
      image: "https://images.unsplash.com/photo-1574328639550-7fda48975ce4?w=400&h=400&fit=crop",
      description: "Famous references and TV appearances",
      socials: { instagram: "#", spotify: "#" }
    },
    {
      name: "Artist Name 3",
      genre: "Indie / Alternative",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
      description: "Well-known releases and festival appearances",
      socials: { instagram: "#", spotify: "#" }
    },
    {
      name: "Artist Name 4",
      genre: "Hip Hop / R&B",
      image: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=400&h=400&fit=crop",
      description: "Underground scene favorite",
      socials: { instagram: "#", spotify: "#" }
    }
  ],
  
  // Events (Add/Remove/Edit events here)
  events: [
    {
      date: "2025-02-15",
      title: "Underground Night Vol. 1",
      venue: "Club Name, Berlin",
      artists: ["Artist Name 1", "Artist Name 2"]
    },
    {
      date: "2025-03-08",
      title: "Spring Sessions",
      venue: "Venue Name, Munich",
      artists: ["Artist Name 3"]
    },
    {
      date: "2025-03-22",
      title: "Late Night Groove",
      venue: "Location TBA",
      artists: ["Artist Name 1", "Artist Name 4"]
    }
  ],
  
  // News (Add/Remove/Edit news here)
  news: [
    {
      date: "2025-01-20",
      title: "New Artist Signing Announcement",
      excerpt: "We're excited to welcome a new talented artist to the STAYGOLD family. Stay tuned for more details...",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop"
    },
    {
      date: "2025-01-10",
      title: "Upcoming Tour Dates Revealed",
      excerpt: "Check out our latest tour schedule featuring multiple artists across Germany and Europe.",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=400&fit=crop"
    },
    {
      date: "2024-12-28",
      title: "Year in Review 2024",
      excerpt: "Looking back at an incredible year of bookings, releases, and unforgettable performances.",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop"
    }
  ],
  
  // Contact & Social
  contact: {
    email: "info@staygold-music.de",
    instagram: "https://instagram.com/staygoldmusic",
    facebook: "https://facebook.com/staygoldmusic"
  },
  
  // Footer
  footer: {
    year: "2025",
    impressumUrl: "http://staygold-music.de/impressum/",
    datenschutzUrl: "http://staygold-music.de/datenschutzerklaerung/"
  }
};

// ==================== END OF EDITABLE CONTENT ====================

const StaygoldMusic = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <Music className="w-6 h-6 text-yellow-500" />
              <span className="text-xl font-bold">STAYGOLD</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['about', 'artists', 'events', 'news', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-300 hover:text-yellow-500 transition-colors capitalize"
                >
                  {item}
                </button>
              ))}
            </div>
            
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/98 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['about', 'artists', 'events', 'news', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-yellow-500 hover:bg-gray-900 capitalize"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-yellow-900/20"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1920&h=1080&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500 bg-clip-text text-transparent animate-pulse">
            {SITE_DATA.hero.title}
          </h1>
          <p className="text-2xl md:text-3xl text-gray-300 mb-8">{SITE_DATA.hero.subtitle}</p>
          <p className="text-xl text-gray-400 mb-12">{SITE_DATA.hero.tagline}</p>
          <button
            onClick={() => scrollToSection('about')}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 flex items-center mx-auto"
          >
            Discover More
            <ChevronDown className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-yellow-500">{SITE_DATA.about.title}</h2>
          <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
            {SITE_DATA.about.description}
          </p>
          <p className="text-2xl font-semibold text-yellow-400">{SITE_DATA.about.cta}</p>
        </div>
      </section>

      {/* Artists Section */}
      <section id="artists" className="py-20 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-yellow-500">Our Artists</h2>
            <p className="text-gray-400">Talented performers across multiple genres</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SITE_DATA.artists.map((artist, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg bg-black/50 backdrop-blur-sm hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{artist.name}</h3>
                  <p className="text-yellow-500 text-sm mb-3">{artist.genre}</p>
                  <p className="text-gray-400 text-sm mb-4">{artist.description}</p>
                  <div className="flex space-x-3">
                    <a href={artist.socials.instagram} className="text-gray-400 hover:text-yellow-500 transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href={artist.socials.spotify} className="text-gray-400 hover:text-yellow-500 transition-colors">
                      <Music className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 px-4 bg-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-yellow-500">Upcoming Events</h2>
            <p className="text-gray-400">Don't miss our latest shows and performances</p>
          </div>
          <div className="space-y-6">
            {SITE_DATA.events.map((event, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-gray-900 to-black p-6 rounded-lg border border-yellow-500/20 hover:border-yellow-500/50 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-4 md:mb-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <Calendar className="w-5 h-5 text-yellow-500" />
                      <span className="text-yellow-500 font-semibold">{formatDate(event.date)}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                    <p className="text-gray-400 mb-2">{event.venue}</p>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-500">{event.artists.join(', ')}</span>
                    </div>
                  </div>
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded-full transition-all">
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-yellow-500">Latest News</h2>
            <p className="text-gray-400">Stay updated with our latest announcements</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SITE_DATA.news.map((item, index) => (
              <div
                key={index}
                className="bg-black/50 rounded-lg overflow-hidden border border-gray-800 hover:border-yellow-500/50 transition-all group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <p className="text-yellow-500 text-sm mb-2">{formatDate(item.date)}</p>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-yellow-500">Get In Touch</h2>
          <p className="text-xl text-gray-300 mb-12">Ready to work with us? Let's connect!</p>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8 mb-12">
            <a
              href={`mailto:${SITE_DATA.contact.email}`}
              className="flex items-center space-x-3 text-gray-300 hover:text-yellow-500 transition-colors"
            >
              <Mail className="w-6 h-6" />
              <span className="text-lg">{SITE_DATA.contact.email}</span>
            </a>
          </div>
          
          <div className="flex justify-center space-x-6">
            <a
              href={SITE_DATA.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 hover:bg-yellow-500 p-4 rounded-full transition-all transform hover:scale-110"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href={SITE_DATA.contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 hover:bg-yellow-500 p-4 rounded-full transition-all transform hover:scale-110"
            >
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-4">Staygold Music, {SITE_DATA.footer.year}</p>
          <div className="flex justify-center space-x-6 text-sm">
            <a
              href={SITE_DATA.footer.impressumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-yellow-500 transition-colors"
            >
              Impressum
            </a>
            <a
              href={SITE_DATA.footer.datenschutzUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-yellow-500 transition-colors"
            >
              Datenschutzerklärung
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StaygoldMusic;