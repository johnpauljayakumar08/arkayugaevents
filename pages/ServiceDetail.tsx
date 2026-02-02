
import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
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
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  Star
} from 'lucide-react';

const serviceData: Record<string, any> = {
  "wedding-planners": {
    title: "Wedding Planning & Management",
    icon: <Heart />,
    heroImage: "https://images.unsplash.com/photo-1519225495810-7517c31d9036?auto=format&fit=crop&q=80&w=2000",
    description: "Experience the magic of a perfectly planned Indian wedding. From royal palace themes to intimate beachfront ceremonies, we handle every cultural nuance with grace and luxury. Our experts specialize in Mandap design, Sangeet choreography, and high-end hospitality management.",
    subServices: [
      { name: "Venue Selection", desc: "Palatial venues, heritage hotels, and luxury resorts across India." },
      { name: "Mandap & Stage Decor", desc: "Bespoke floral installations and traditional royal setups." },
      { name: "Catering & Menu", desc: "Authentic regional cuisines and gourmet global buffets." },
      { name: "Guest Hospitality", desc: "VIP guest relations and luxury travel logistics." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Royal Indian Weddings", "Mandap Decor", "Sangeet Planning"]
  },
  "corporate-event-management": {
    title: "Corporate Event Management",
    icon: <Briefcase />,
    heroImage: "https://images.unsplash.com/photo-1540575861501-7c91c14c9951?auto=format&fit=crop&q=80&w=2000",
    description: "We elevate your brand through professionally executed corporate events. Whether it's a tech conclave in Bangalore or a luxury gala in Mumbai, our team delivers precision, professionalism, and world-class production standards.",
    subServices: [
      { name: "Conferences", desc: "End-to-end management of summits and seminars." },
      { name: "Gala Dinners", desc: "High-end corporate hospitality and entertainment." },
      { name: "Awards Nights", desc: "Grand stage production and celebrity management." },
      { name: "Team Building", desc: "Innovative employee engagement and offsite events." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["MICE Events India", "Tech Conferences", "Brand Launches"]
  },
  "birthday-party-planners": {
    title: "Birthday Parties & Private Events",
    icon: <PartyPopper />,
    heroImage: "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=2000",
    description: "Celebrate milestones with vibrant colors and creative themes. From 1st birthdays to 50th anniversaries, we bring joy and excitement to your private celebrations with customized decor and top-tier entertainment.",
    subServices: [
      { name: "Theme Design", desc: "Customized props and immersive world-building." },
      { name: "Entertainment", desc: "Magicians, anchors, and interactive games." },
      { name: "Gourmet Cakes", desc: "Designer cakes tailored to your party theme." },
      { name: "Return Gifts", desc: "Curated and personalized favors for all guests." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Theme Birthdays", "Private Parties", "Anniversary Planning"]
  },
  "product-launch-event-management": {
    title: "Product Launch & Brand Activation",
    icon: <Rocket />,
    heroImage: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=2000",
    description: "Make a statement with impactful brand activations. We design events that capture the market's attention and create lasting impressions through interactive technology and grand unveilings.",
    subServices: [
      { name: "Mall Activation", desc: "Creative pop-up stalls in high-traffic Indian malls." },
      { name: "Grand Unveiling", desc: "Dramatic reveals with lights, smoke, and tech." },
      { name: "Promoter Manpower", desc: "Professional staff for brand representation." },
      { name: "Social Media PR", desc: "Viral launch strategies and influencer invites." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Brand Activations", "Product Reveals", "PR Events"]
  },
  "exhibition-event-management": {
    title: "Exhibition & Trade Show Management",
    icon: <Presentation />,
    heroImage: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80&w=2000",
    description: "Our exhibition management services help brands stand out in crowded trade halls. From 3D stall visualization to complex on-site fabrication, we ensure your exhibition space is both functional and striking.",
    subServices: [
      { name: "Stall Design", desc: "Creative 3D designs for maximum brand visibility." },
      { name: "Fabrication", desc: "High-quality stall construction with premium finishes." },
      { name: "Visitor Engagement", desc: "Lead generation tech and interactive displays." },
      { name: "On-site Logistics", desc: "Seamless handling of materials and manpower." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Trade Shows", "Expo Stalls", "Business Exhibitions"]
  },
  "stage-sound-lighting-services": {
    title: "Stage, Sound & Lighting",
    icon: <Lightbulb />,
    heroImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=2000",
    description: "Transform your event with professional production standards. We provide world-class sound systems, intelligent lighting solutions, and immersive LED visuals that set the stage for extraordinary experiences.",
    subServices: [
      { name: "Sound Engineering", desc: "Line-array systems for crystal clear audio." },
      { name: "Intelligent Lighting", desc: "Moving heads, beams, and washes for mood control." },
      { name: "Visual Media", desc: "P2/P3 LED walls for high-resolution event content." },
      { name: "Stage Construction", desc: "Modular stages and custom scenic structures." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Event Production", "AV Rental", "Concert Lighting"]
  },
  "event-decor-theme-design": {
    title: "Event Decor & Theme Design",
    icon: <Palette />,
    heroImage: "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=2000",
    description: "Our design studio creates immersive environments using traditional Indian elements blended with modern luxury. We specialize in bespoke floral arrangements, custom props, and atmospheric transformations.",
    subServices: [
      { name: "Floral Design", desc: "Exquisite arrangements using fresh exotic flowers." },
      { name: "Prop Design", desc: "Custom-built backdrops and themed installations." },
      { name: "Lounge Styling", desc: "High-end furniture and fabric-based decor sets." },
      { name: "Mood Lighting", desc: "Ambient light design to highlight architectural beauty." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Bespoke Decor", "Themed Environments", "Luxury Sets"]
  },
  "event-catering-hospitality": {
    title: "Catering & Hospitality Services",
    icon: <Utensils />,
    heroImage: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=2000",
    description: "Exceptional culinary journeys and warm Indian hospitality. We manage multi-cuisine catering and full-scale hospitality logistics to ensure every guest feels like royalty.",
    subServices: [
      { name: "Gourmet Catering", desc: "Exquisite multi-cuisine menus with fine dining service." },
      { name: "Hospitality Management", desc: "VIP guest relations and check-in coordination." },
      { name: "Travel Logistics", desc: "Luxury car rentals and airport transfer management." },
      { name: "Accommodation", desc: "Handling bulk bookings at premium hotels and resorts." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Luxury Catering", "Guest Hospitality", "Event Logistics"]
  },
  "artist-management-event-entertainment": {
    title: "Artist Management & Entertainment",
    icon: <Music />,
    heroImage: "https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&q=80&w=2000",
    description: "Curated entertainment that keeps your audience engaged and energized. From international artists to traditional folk performers, we manage all logistics for a flawless show.",
    subServices: [
      { name: "Celebrity Booking", desc: "Sourcing and managing A-list talent and performers." },
      { name: "Live Bands", desc: "Fusion bands, acoustic sets, and traditional ensembles." },
      { name: "DJs & Producers", desc: "Top-tier musical artists for grand celebrations." },
      { name: "Performance Art", desc: "Traditional dance troupes and interactive acts." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Celebrity Booking", "Live Performance", "Event Artists"]
  },
  "event-photography-videography": {
    title: "Photography & Videography",
    icon: <Camera />,
    heroImage: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2000",
    description: "Timeless storytelling through professional lenses. Our cinematic team captures the essence of your event using high-end technology and creative post-production techniques.",
    subServices: [
      { name: "Cinematic Films", desc: "Story-driven high-resolution event films." },
      { name: "Candid Photography", desc: "Capturing natural emotions and spontaneous joy." },
      { name: "Drone Coverage", desc: "Stunning aerial perspectives for large events." },
      { name: "Live Streaming", desc: "Broadcast your event live across digital platforms." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800"
    ],
    keywords: ["Event Cinema", "Candid Photos", "Drone Videography"]
  }
};

const ServiceDetail: React.FC = () => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [serviceSlug]);

  const service = serviceSlug ? serviceData[serviceSlug] : null;

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="text-center max-w-md">
           <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Sparkles size={40} />
           </div>
           <h2 className="text-3xl font-bold text-primary mb-4 font-serif">Service Details Coming Soon</h2>
           <p className="text-gray-600 mb-8">We are currently updating this section with exciting new content. Check back shortly!</p>
           <Link to="/event-management-services" className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-maroon-light transition-all inline-block">
             Explore All Services
           </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[65vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={service.heroImage} 
            alt={service.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link to="/event-management-services" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors group bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} /> Back to Services
          </Link>
          <div className="max-w-4xl">
            <div className="w-16 h-16 bg-secondary text-white rounded-2xl flex items-center justify-center mb-8 shadow-2xl border border-white/20">
              {React.cloneElement(service.icon as React.ReactElement, { size: 32 })}
            </div>
            <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight font-serif">
              {service.title}
            </h1>
            <div className="flex flex-wrap gap-3">
              {service.keywords.map((kw: string, i: number) => (
                <span key={i} className="text-[10px] uppercase tracking-widest text-secondary font-bold bg-white/10 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Feature Grid */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-2/3">
              <div className="mb-20">
                <h4 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Service Overview</h4>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 font-serif">Transforming Concepts into Experiences</h2>
                <p className="text-gray-600 text-xl leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="h-1 w-20 bg-secondary"></div>
              </div>

              <div className="mb-20">
                <h3 className="text-2xl font-bold text-primary mb-12 flex items-center gap-3 font-serif">
                  <Star className="text-secondary" fill="currentColor" size={24} /> What We Offer
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {service.subServices.map((sub: any, idx: number) => (
                    <div key={idx} className="group p-8 rounded-[2rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:border-secondary/20 transition-all duration-300 transform hover:-translate-y-1">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <CheckCircle2 size={24} />
                      </div>
                      <h4 className="text-xl font-bold text-primary mb-3">
                        {sub.name}
                      </h4>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {sub.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery Section */}
              {service.gallery && service.gallery.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-10 font-serif">Portfolio & Inspirations</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {service.gallery.map((img: string, i: number) => (
                      <div key={i} className="h-72 rounded-3xl overflow-hidden shadow-xl group relative">
                        <img 
                          src={img} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                          alt={`${service.title} Gallery ${i+1}`} 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Sticky */}
            <div className="lg:w-1/3">
              <div className="sticky top-28 space-y-8">
                <div className="bg-primary text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden border border-white/10">
                  <div className="absolute top-0 right-0 p-6 opacity-10">
                    <Sparkles size={140} />
                  </div>
                  <h3 className="text-2xl font-bold mb-6 font-serif">Plan Your Event</h3>
                  <p className="text-white/70 mb-10 text-lg leading-relaxed">
                    Ready to turn your vision into an extraordinary experience? Let's discuss your requirements today.
                  </p>
                  <Link 
                    to="/contact-event-planner" 
                    className="block w-full text-center bg-secondary text-white py-5 rounded-2xl font-bold hover:bg-white hover:text-primary transition-all shadow-xl text-lg transform hover:scale-105 active:scale-95"
                  >
                    Get a Free Quote
                  </Link>
                  <div className="flex items-center justify-center gap-2 mt-8 text-white/40 text-[10px] uppercase tracking-widest font-bold">
                    <CheckCircle2 size={12} /> Satisfaction Guaranteed
                  </div>
                </div>

                <div className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100">
                  <h4 className="text-xl font-bold text-primary mb-8 font-serif">Why Choose Us?</h4>
                  <ul className="space-y-6">
                    {[
                      { title: 'Local Expertise', desc: 'Deep roots in the Indian market.' },
                      { title: 'Pan-India Reach', desc: 'Execution capability in all major cities.' },
                      { title: 'Transparent Pricing', desc: 'No hidden costs, complete honesty.' },
                      { title: 'Tech-First Approach', desc: 'Digital coordination for seamless events.' }
                    ].map((item, i) => (
                      <li key={i} className="flex items-start">
                        <Star className="text-secondary mr-4 shrink-0 mt-1" size={16} fill="currentColor" />
                        <div>
                          <p className="font-bold text-primary text-sm mb-1">{item.title}</p>
                          <p className="text-gray-500 text-xs">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
         <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary mb-6 font-serif">Explore more of our premium services</h2>
            <Link to="/event-management-services" className="text-secondary font-bold inline-flex items-center hover:text-primary transition-colors text-xl group">
                Back to All Offerings <ChevronRight size={24} className="ml-1 group-hover:translate-x-2 transition-transform" />
            </Link>
         </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
