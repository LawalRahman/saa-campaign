import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Users, MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    role: 'volunteer'
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Ready for Django API integration
    alert('Thank you for joining the movement! We will be in touch soon.');
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-apc-green font-bold uppercase tracking-widest text-sm">Join Us</h2>
          <h3 className="text-4xl font-bold text-slate-900">Get Involved</h3>
          <p className="text-slate-600 leading-relaxed">
            The movement for a better Oyo starts with you. Join thousands of volunteers across the state to help spread the vision of Senator Sharafadeen Alli.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-apc-blue/5 rounded-2xl flex items-center justify-center text-apc-blue">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Campaign Headquarters</p>
              <p className="text-sm text-slate-500">Ibadan, Oyo State, Nigeria</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-apc-green/5 rounded-2xl flex items-center justify-center text-apc-green">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Hotline</p>
              <p className="text-sm text-slate-500">+234 (0) 800-ALLI-2027</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-apc-blue/5 rounded-2xl flex items-center justify-center text-apc-blue">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Email</p>
              <p className="text-sm text-slate-500">info@alliforgovernor.com</p>
            </div>
          </div>
        </div>

        <div className="bg-apc-blue p-8 rounded-[2rem] text-white space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
            <Users className="w-48 h-48" />
          </div>
          <h4 className="text-xl font-bold">Newsletter Signup</h4>
          <p className="text-white/80 text-sm">Receive exclusive campaign updates and news directly to your inbox.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email address"
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <button className="bg-white text-apc-blue px-4 py-3 rounded-xl font-bold text-sm">Subscribe</button>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100"
      >
        <h4 className="text-2xl font-bold text-slate-900 mb-8">Volunteer Sign-up</h4>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Full Name</label>
              <input 
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text" 
                placeholder="John Doe"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm focus:border-apc-green focus:outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Phone Number</label>
              <input 
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                type="tel" 
                placeholder="+234..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm focus:border-apc-green focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Email Address</label>
            <input 
              required
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email" 
              placeholder="john@example.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm focus:border-apc-green focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Area of Interest</label>
            <select 
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm focus:border-apc-green focus:outline-none transition-colors"
            >
              <option value="volunteer">Volunteer</option>
              <option value="donor">Donor</option>
              <option value="organizer">Local Organizer</option>
              <option value="youth-advocate">Youth Advocate</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Message (Optional)</label>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us how you'd like to help..."
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm focus:border-apc-green focus:outline-none transition-colors resize-none"
            />
          </div>

          <button type="submit" className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2">
            Submit Application <Send className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
