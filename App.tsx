
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Menu, 
  X,
  ChevronRight,
  ArrowRight,
  Calendar,
  Heart,
  Briefcase,
  Music,
  Camera,
  Layers,
  Sparkles,
  Award,
  Zap
} from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-event-management-company' },
    { name: 'Services', path: '/event-management-services' },
    { name: 'Gallery', path: '/event-gallery' },
    { name: 'Contact', path: '/contact-event-planner' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 border-b border-gray-100 shadow-sm sticky-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-primary tracking-tight">ARKAYUGA</span>
              <span className="text-[10px] uppercase tracking-widest text-secondary font-bold -mt-1">Events & Planning</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? 'text-primary' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact-event-planner"
              className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-maroon-light transition-all shadow-md hover:shadow-lg"
            >
              Get a Quote
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 border-b border-gray-50 last:border-0"
              >
                {link.name}
              </Link>
            ))}
            <div className="p-3">
              <Link
                to="/contact-event-planner"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-primary text-white px-5 py-3 rounded-md text-base font-bold shadow-md"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-white tracking-tight">ARKAYUGA</span>
              <span className="text-[10px] uppercase tracking-widest text-secondary font-bold -mt-1">Events & Planning</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Creating unforgettable experiences through professional event planning. We turn your ideas into seamless reality.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-secondary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-serif">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about-event-management-company" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/event-management-services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/event-gallery" className="text-gray-400 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact-event-planner" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-serif">Our Services</h4>
            <ul className="space-y-3">
              <li><Link to="/wedding-planners" className="text-gray-400 hover:text-white transition-colors">Wedding Planning</Link></li>
              <li><Link to="/corporate-event-management" className="text-gray-400 hover:text-white transition-colors">Corporate Events</Link></li>
              <li><Link to="/birthday-party-planners" className="text-gray-400 hover:text-white transition-colors">Private Parties</Link></li>
              <li><Link to="/product-launch-event-management" className="text-gray-400 hover:text-white transition-colors">Brand Activations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 font-serif">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-secondary shrink-0 mt-1" size={18} />
                <span className="text-gray-400">Headquarters, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-secondary shrink-0" size={18} />
                <span className="text-gray-400">+91 XXXXXXXXXX</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-secondary shrink-0" size={18} />
                <span className="text-gray-400">info@arkayugaevents.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Arkayuga Events. All rights reserved. | <Link to="#" className="hover:text-white">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-event-management-company" element={<About />} />
            <Route path="/event-management-services" element={<Services />} />
            <Route path="/event-gallery" element={<Gallery />} />
            <Route path="/contact-event-planner" element={<Contact />} />
            {/* Dynamic Service Routes */}
            <Route path="/:serviceSlug" element={<ServiceDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
