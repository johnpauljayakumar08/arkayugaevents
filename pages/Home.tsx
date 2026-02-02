
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  ArrowRight, 
  Heart, 
  Briefcase, 
  Music, 
  Mic2, 
  Camera, 
  ShieldCheck, 
  Zap, 
  Gem,
  CheckCircle2,
  Calendar,
  Sparkles
} from 'lucide-react';

const Home: React.FC = () => {
  const services = [
    { title: 'Wedding Planning & Decor', icon: <Heart className="text-primary" size={28} />, slug: 'wedding-planners' },
    { title: 'Corporate Event Management', icon: <Briefcase className="text-primary" size={28} />, slug: 'corporate-event-management' },
    { title: 'Birthday & Private Parties', icon: <Calendar className="text-primary" size={28} />, slug: 'birthday-party-planners' },
    { title: 'Product Launches', icon: <Zap className="text-primary" size={28} />, slug: 'product-launch-event-management' },
    { title: 'Exhibition & Trade Shows', icon: <Gem className="text-primary" size={28} />, slug: 'exhibition-event-management' },
    { title: 'Artist & Entertainment', icon: <Music className="text-primary" size={28} />, slug: 'artist-management-event-entertainment' },
  ];

  return (
    <div className="flex flex-col overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519225495810-7517c31d9036?auto=format&fit=crop&q=80&w=2000" 
            alt="Indian Wedding Mandap Decor" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Creating Memorable <span className="text-secondary italic">Events</span> That Last a Lifetime
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
              We are a professional event management company delivering seamless, creative, and stress-free events across India—from concept to execution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/contact-event-planner" 
                className="bg-primary hover:bg-maroon-light text-white px-8 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-xl flex items-center justify-center"
              >
                Plan Your Event <ChevronRight className="ml-2" size={20} />
              </Link>
              <Link 
                to="/contact-event-planner" 
                className="bg-white hover:bg-gray-100 text-primary px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Brief */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800" className="rounded-2xl shadow-lg mt-8 h-full object-cover" alt="Indian Wedding Couple" />
                <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800" className="rounded-2xl shadow-lg h-full object-cover" alt="Indian Event Entrance Decor" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-8 rounded-2xl shadow-2xl hidden md:block border-4 border-white">
                <span className="text-4xl font-bold block">100+</span>
                <span className="text-sm uppercase tracking-widest font-bold">Events Managed</span>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h4 className="text-secondary font-bold uppercase tracking-[0.2em] mb-4 text-sm">About Arkayuga</h4>
              <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">Excellence in Indian Event Planning</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Specializing in corporate events, luxury weddings, and brand activations across India. With our deep-rooted creative mindset and flawless execution, we turn your ideas into unforgettable experiences.
              </p>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {['Creative event concepts', 'End to end event planning', 'Trusted vendor network', 'Budget friendly solutions'].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-700 font-medium">
                    <CheckCircle2 className="text-secondary mr-3" size={20} /> {item}
                  </li>
                ))}
              </ul>
              
              <Link 
                to="/about-event-management-company" 
                className="text-primary font-bold text-lg inline-flex items-center group"
              >
                Learn More About Us <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-secondary font-bold uppercase tracking-[0.2em] mb-4 text-sm">Our Expertise</h4>
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">Our Premium Services</h2>
            <p className="text-gray-600 text-lg">
              Delivering professional and culturally rich event solutions tailored to your unique vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all group border border-gray-100 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <div className="group-hover:text-white transition-colors">{service.icon}</div>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Bespoke coordination and creative themes tailored to make your celebration truly exceptional and culturally authentic.
                </p>
                <Link to={`/${service.slug}`} className="text-secondary font-bold flex items-center hover:text-primary transition-colors text-lg">
                  Explore Service <ChevronRight size={18} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link 
              to="/event-management-services" 
              className="bg-primary text-white px-10 py-5 rounded-full font-bold shadow-lg hover:bg-maroon-light transition-all inline-block text-lg"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Gallery Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div className="max-w-xl">
                 <h4 className="text-secondary font-bold uppercase tracking-[0.2em] mb-4 text-sm">Our Portfolio</h4>
                 <h2 className="text-3xl md:text-5xl font-bold text-primary">Moments We Created</h2>
              </div>
              <Link to="/event-gallery" className="text-primary font-bold hover:text-secondary transition-colors mt-6 md:mt-0 flex items-center">
                 View Full Gallery <ChevronRight size={20} />
              </Link>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 h-[600px]">
              <div className="lg:col-span-2 h-full rounded-3xl overflow-hidden shadow-xl group">
                 <img src="https://images.unsplash.com/photo-1519225495810-7517c31d9036?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Royal Wedding" />
              </div>
              <div className="h-full rounded-3xl overflow-hidden shadow-xl group">
                 <img src="https://images.unsplash.com/photo-1540575861501-7c91c14c9951?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Corporate Conclave" />
              </div>
              <div className="h-full rounded-3xl overflow-hidden shadow-xl group">
                 <img src="https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Decor Excellence" />
              </div>
           </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h4 className="text-secondary font-bold uppercase tracking-[0.2em] mb-4 text-sm">The Arkayuga Edge</h4>
              <h2 className="text-3xl md:text-5xl font-bold mb-10 leading-tight">Why Clients Choose Our Team</h2>
              
              <div className="space-y-10">
                {[
                  { title: 'Experienced Planners', desc: 'A dedicated team of experts in Indian event management with 10+ years of collective experience.' },
                  { title: 'Customized Themes', desc: 'Bespoke designs ranging from traditional Marwari styles to modern minimal aesthetics.' },
                  { title: 'Reliable Vendor Network', desc: 'Access to the best florists, caterers, and artists across major Indian cities.' },
                  { title: 'On-time Flawless Execution', desc: 'Precise coordination that ensures your event runs like clockwork.' },
                ].map((reason, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                      <ShieldCheck className="text-secondary" size={28} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{reason.title}</h3>
                      <p className="text-white/60 leading-relaxed text-lg">{reason.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl h-64 w-full object-cover" alt="Indian Gala" />
                <img src="https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl h-80 w-full object-cover" alt="Mandap Detail" />
              </div>
              <div className="space-y-4 pt-16">
                <img src="https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl h-80 w-full object-cover" alt="Concert" />
                <img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl h-64 w-full object-cover" alt="Indian Catering" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary rounded-[50px] p-10 md:p-24 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden text-center md:text-left">
            <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
               <Sparkles size={400} />
            </div>
            <div className="mb-10 md:mb-0 relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Planning an event?</h2>
              <p className="text-white/90 text-2xl font-medium leading-relaxed">Let’s make it extraordinary. Talk to our expert planners today and get a free quote.</p>
            </div>
            <Link 
              to="/contact-event-planner" 
              className="bg-primary text-white px-12 py-6 rounded-full font-black text-xl hover:bg-white hover:text-primary transition-all shadow-2xl relative z-10 transform hover:scale-105"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
