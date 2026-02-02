
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Briefcase, 
  PartyPopper, 
  Rocket, 
  Presentation, 
  Lightbulb, 
  Utensils, 
  Music, 
  Camera, 
  Palette,
  ArrowRight
} from 'lucide-react';

const Services: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const serviceList = [
    {
      slug: "wedding-planners",
      title: "Wedding Planning & Management",
      icon: <Heart />,
      desc: "Comprehensive wedding planning including venue selection, royal decor, gourmet catering, and guest hospitality for your dream Indian wedding.",
      keywords: "wedding planners, wedding event management, wedding decor services",
      img: "https://images.unsplash.com/photo-1519225495810-7517c31d9036?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "corporate-event-management",
      title: "Corporate Event Management",
      icon: <Briefcase />,
      desc: "Professional conferences, seminars, annual meets, and team-building events managed with precision and global production standards.",
      keywords: "corporate event management, business event planners",
      img: "https://images.unsplash.com/photo-1540575861501-7c91c14c9951?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "birthday-party-planners",
      title: "Birthday Parties & Private Events",
      icon: <PartyPopper />,
      desc: "Creative theme-based parties, anniversaries, and social celebrations with vibrant decor and engaging entertainment for all ages.",
      keywords: "birthday party planners, private event management",
      img: "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "product-launch-event-management",
      title: "Product Launch & Brand Activation",
      icon: <Rocket />,
      desc: "Impactful brand stories told through grand unveilings, mall activations, and interactive experiences that captivate your target audience.",
      keywords: "product launch events, brand activation agency",
      img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "exhibition-event-management",
      title: "Exhibition & Trade Show Management",
      icon: <Presentation />,
      desc: "End-to-end exhibition management including creative stall design, logistics, on-site fabrication, and visitor management solutions.",
      keywords: "exhibition management, trade show organizers",
      img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "stage-sound-lighting-services",
      title: "Stage, Sound & Lighting",
      icon: <Lightbulb />,
      desc: "Professional AV production, intelligent lighting, line-array sound systems, and massive LED walls for concerts and grand stages.",
      keywords: "stage sound lighting services, event production",
      img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "event-decor-theme-design",
      title: "Event Decor & Theme Design",
      icon: <Palette />,
      desc: "Artistic floral arrangements, bespoke furniture, and immersive theme environments designed to reflect your unique event style.",
      keywords: "event decor services, theme event planners",
      img: "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "event-catering-hospitality",
      title: "Catering & Hospitality Services",
      icon: <Utensils />,
      desc: "Exquisite multi-cuisine catering, VIP guest relations, hotel coordination, and luxury transport for a seamless guest experience.",
      keywords: "event catering services, event hospitality management",
      img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "artist-management-event-entertainment",
      title: "Artist Management & Entertainment",
      icon: <Music />,
      desc: "Access to celebrity performers, live bands, professional DJs, and traditional dancers to add high-energy excitement to your event.",
      keywords: "artist management, event entertainment services",
      img: "https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&q=80&w=1200"
    },
    {
      slug: "event-photography-videography",
      title: "Photography & Videography",
      icon: <Camera />,
      desc: "Professional cinematic coverage, candid photography, and drone shots that capture every emotion and detail of your special moments.",
      keywords: "event photography services, event videography",
      img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="bg-primary py-24 text-center text-white relative">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Services</h1>
          <p className="text-secondary font-bold tracking-[0.3em] uppercase">Complete Event Planning Solutions</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {serviceList.map((service, idx) => (
              <div 
                key={idx} 
                className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                  <div className="absolute top-4 left-4 bg-primary/90 text-white p-3 rounded-2xl shadow-lg backdrop-blur-sm">
                    {React.cloneElement(service.icon as React.ReactElement, { size: 24 })}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-primary mb-3 leading-tight">{service.title}</h3>
                  <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <Link 
                    to={`/${service.slug}`}
                    className="mt-auto inline-flex items-center text-secondary font-bold hover:text-primary transition-colors gap-2 text-lg"
                  >
                    View Details <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-24 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Need a Custom Event Package?</h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            We understand that every event is unique. Contact our team to design a personalized plan that fits your vision and budget.
          </p>
          <Link 
            to="/contact-event-planner" 
            className="bg-secondary text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-white hover:text-primary transition-all shadow-2xl"
          >
            Request a Free Proposal
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
