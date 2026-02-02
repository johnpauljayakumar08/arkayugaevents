
import React from 'react';
import { Target, Eye, Gem, Users, Smile, Star, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-primary py-20 text-center text-white relative">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Arkayuga Events</h1>
          <p className="text-secondary font-bold tracking-[0.3em] uppercase">Who We Are & What We Stand For</p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200" 
                alt="Professional Indian Event Setup" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Expert Event Planning at Your Service</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  We are a fast-growing event management and event planning company with a strong focus on creativity, coordination, and customer satisfaction. Though we are a startup with a handful of successful events, our passion and professionalism set us apart.
                </p>
                <p>
                  Our team includes experienced event planners, designers, coordinators, and production specialists who work together to deliver seamless events of all sizes. We believe that every event should be a masterpiece, reflecting the personality and goals of our clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="bg-white p-10 rounded-2xl shadow-sm border-l-8 border-secondary">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                <Target className="text-secondary" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg">
                To deliver memorable, well-organized, and visually stunning events while ensuring a stress-free experience for our clients. We strive for perfection in every logistical detail.
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-sm border-l-8 border-primary">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Eye className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg">
                To become a trusted and leading event management company known for creativity, reliability, and excellence in execution across India and beyond.
              </p>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Core Values</h2>
            <div className="w-24 h-1 bg-secondary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Creativity & Innovation', icon: <Sparkles className="text-secondary" />, desc: 'Thinking outside the box for unique experiences.' },
              { title: 'Commitment to Quality', icon: <Gem className="text-secondary" />, desc: 'Never compromising on the standard of our delivery.' },
              { title: 'Transparent Communication', icon: <Users className="text-secondary" />, desc: 'Keeping you informed at every step of the way.' },
              { title: 'Customer First Approach', icon: <Smile className="text-secondary" />, desc: 'Your happiness and satisfaction are our top priority.' },
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl text-center shadow-sm hover:translate-y-[-8px] transition-all">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h4 className="text-xl font-bold text-primary mb-2">{value.title}</h4>
                <p className="text-gray-500">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Team stats/banner */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <div className="text-5xl font-bold text-secondary mb-2">50+</div>
                    <div className="text-white/70 uppercase tracking-widest font-bold text-xs">Weddings Planned</div>
                </div>
                <div>
                    <div className="text-5xl font-bold text-secondary mb-2">30+</div>
                    <div className="text-white/70 uppercase tracking-widest font-bold text-xs">Corporate Events</div>
                </div>
                <div>
                    <div className="text-5xl font-bold text-secondary mb-2">100%</div>
                    <div className="text-white/70 uppercase tracking-widest font-bold text-xs">Client Satisfaction</div>
                </div>
                <div>
                    <div className="text-5xl font-bold text-secondary mb-2">24/7</div>
                    <div className="text-white/70 uppercase tracking-widest font-bold text-xs">Event Support</div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default About;
