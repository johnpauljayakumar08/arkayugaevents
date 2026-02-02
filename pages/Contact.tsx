
import React from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, ShieldCheck } from 'lucide-react';
import { EventType } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    mobile: '',
    eventType: EventType.Wedding,
    date: '',
    location: '',
    budget: '',
    message: ''
  });

  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setSubmitted(true);
    // In a real app, send to API here
  };

  return (
    <div className="flex flex-col">
      <section className="bg-primary py-24 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Let’s Plan Your Perfect Event</h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Share your event details and our expert planners will contact you within 24 hours to create a customized experience.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Details */}
            <div className="lg:w-1/3 space-y-12">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-6">Direct Contact</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-secondary border border-gray-100">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-1">Call Us</p>
                      <p className="text-xl font-bold text-primary">+91 XXXXXXXXXX</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-secondary border border-gray-100">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-1">Email Us</p>
                      <p className="text-xl font-bold text-primary">info@arkayugaevents.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-secondary border border-gray-100">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-1">Visit Us</p>
                      <p className="text-xl font-bold text-primary">Head Office, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <h4 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                  <Clock className="text-secondary" size={20} /> Response Time
                </h4>
                <p className="text-gray-600 mb-6">
                  We value your time. Our team typically responds to all inquiries within 24 business hours.
                </p>
                <div className="flex gap-4">
                  <button className="flex-1 bg-primary text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-maroon-light transition-all">
                    <Phone size={16} /> Call Now
                  </button>
                  <button className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-green-700 transition-all">
                    <MessageCircle size={16} /> WhatsApp
                  </button>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:w-2/3">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100 relative overflow-hidden">
                {submitted ? (
                  <div className="text-center py-20">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <ShieldCheck size={48} />
                    </div>
                    <h2 className="text-3xl font-bold text-primary mb-4">Message Sent Successfully!</h2>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                      Thank you for choosing Arkayuga Events. One of our event specialists will contact you shortly.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="text-primary font-bold underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-10">
                      <h2 className="text-3xl font-bold text-primary mb-2">Get a Free Event Consultation</h2>
                      <p className="text-gray-500">Tell us about your event and we’ll create a customized plan that fits your vision and budget.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                          <input 
                            required
                            type="email" 
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="email@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Mobile Number</label>
                          <input 
                            required
                            type="tel" 
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="+91 XXXXXXXXXX"
                            value={formData.mobile}
                            onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Event Type</label>
                          <select 
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            value={formData.eventType}
                            onChange={(e) => setFormData({...formData, eventType: e.target.value as EventType})}
                          >
                            <option value={EventType.Wedding}>Wedding</option>
                            <option value={EventType.Corporate}>Corporate Event</option>
                            <option value={EventType.Birthday}>Birthday Party</option>
                            <option value={EventType.Exhibition}>Exhibition</option>
                            <option value={EventType.Other}>Others</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Event Date</label>
                          <input 
                            required
                            type="date" 
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            value={formData.date}
                            onChange={(e) => setFormData({...formData, date: e.target.value})}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Event Location</label>
                          <input 
                            required
                            type="text" 
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            placeholder="City, State"
                            value={formData.location}
                            onChange={(e) => setFormData({...formData, location: e.target.value})}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Estimated Budget (Optional)</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                          placeholder="INR XXX,XXX"
                          value={formData.budget}
                          onChange={(e) => setFormData({...formData, budget: e.target.value})}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Message / Event Requirements</label>
                        <textarea 
                          rows={4}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                          placeholder="Tell us more about your vision..."
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                        />
                      </div>

                      <button 
                        type="submit"
                        className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-maroon-light transition-all shadow-xl"
                      >
                        Book My Event <Send size={20} />
                      </button>
                      
                      <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                        <ShieldCheck size={14} /> Your information is safe with us. We respect your privacy.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
