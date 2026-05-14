
import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';

const mediaItems = [
  { id: 1, type: 'image', title: 'Community Outreach in Ibadan', category: 'Events', image: '/assets/outreach.png' },
  { id: 2, type: 'image', title: 'The Vision for Agriculture', category: 'Campaign', image: '/assets/agriculture.png' },
  { id: 3, type: 'image', title: 'Our Vision for Oyo', category: 'Vision', image: '/assets/vision.png' },
  { id: 4, type: 'image', title: 'Youth Empowerment Summit', category: 'Programs', image: '/assets/outreach.png' },
  { id: 5, type: 'image', title: 'Agriculture Transformation', category: 'Press', image: '/assets/agriculture.png' },
  { id: 6, type: 'image', title: 'Ibadan Modernization', category: 'Events', image: '/assets/vision.png' },
];

const Media = () => {
  return (
    <section id="media" className="section-padding bg-slate-50">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-4">
          <h2 className="text-apc-green font-bold uppercase tracking-widest text-sm">Media & Press</h2>
          <h3 className="text-4xl font-bold text-slate-900">Campaign Gallery</h3>
          <p className="text-slate-600 max-w-xl">
            Stay updated with the latest moments from the campaign trail and our vision for a better Oyo.
          </p>
        </div>
        <button className="flex items-center gap-2 text-apc-green font-bold hover:gap-3 transition-all whitespace-nowrap">
          View All Press Releases <ExternalLink className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mediaItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100"
          >
            <div className="aspect-video bg-slate-200 relative overflow-hidden">
               <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
               
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 {item.type === 'video' && <Play className="w-12 h-12 fill-white text-white" />}
               </div>
            </div>
            
            <div className="p-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-apc-green bg-apc-green/5 px-2 py-1 rounded-md mb-2 inline-block">
                {item.category}
              </span>
              <h4 className="text-lg font-bold text-slate-900 group-hover:text-apc-green transition-colors">
                {item.title}
              </h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Media;
