
import React from 'react';

const Gallery: React.FC = () => {
  const categories = ['All', 'Weddings', 'Corporate', 'Social', 'Decor'];
  const [activeCategory, setActiveCategory] = React.useState('All');

  const galleryItems = [
    { id: 1, category: 'Weddings', img: 'https://images.unsplash.com/photo-1519225495810-7517c31d9036?auto=format&fit=crop&q=80&w=1200', title: 'The Royal Mandap' },
    { id: 2, category: 'Corporate', img: 'https://images.unsplash.com/photo-1540575861501-7c91c14c9951?auto=format&fit=crop&q=80&w=1200', title: 'Business Conclave 2024' },
    { id: 3, category: 'Decor', img: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1200', title: 'Traditional Floral Decor' },
    { id: 4, category: 'Social', img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200', title: 'Grand Sangeet Night' },
    { id: 5, category: 'Weddings', img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200', title: 'Elegant Indian Couple' },
    { id: 6, category: 'Corporate', img: 'https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=1200', title: 'Annual Brand Launch' },
    { id: 7, category: 'Decor', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200', title: 'Modern Reception Setup' },
    { id: 8, category: 'Social', img: 'https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&q=80&w=1200', title: 'Vibrant Party Celebration' },
    { id: 9, category: 'Decor', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200', title: 'Lakeside Wedding Theme' },
  ];

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-primary py-24 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Event Gallery</h1>
          <p className="text-secondary font-bold tracking-[0.3em] uppercase">Visual Journey of Our Success</p>
        </div>
      </section>

      <section className="py-16 bg-white flex-grow">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all border ${
                  activeCategory === cat 
                    ? 'bg-primary text-white border-primary shadow-lg' 
                    : 'bg-white text-gray-500 border-gray-200 hover:border-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map(item => (
              <div 
                key={item.id} 
                className="group relative h-80 overflow-hidden rounded-2xl shadow-lg"
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-secondary font-bold text-xs uppercase tracking-widest mb-1">{item.category}</span>
                  <h3 className="text-white text-2xl font-bold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gray-50 border-t border-gray-100">
         <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">Ready to create your own memories?</h2>
            <p className="text-gray-600 mb-10 text-lg">Every great event starts with a conversation. Let's talk about yours.</p>
            <a href="#/contact-event-planner" className="bg-primary text-white px-10 py-5 rounded-full font-bold shadow-xl hover:bg-maroon-light transition-all">
                Start Planning Today
            </a>
         </div>
      </section>
    </div>
  );
};

export default Gallery;
