import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/blogData';

const BlogSection = () => {
  return (
    <section id="blog" className="section-padding">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-4">
          <h2 className="text-apc-green font-bold uppercase tracking-widest text-sm">Insights & Updates</h2>
          <h3 className="text-4xl font-bold text-slate-900">From the Campaign Desk</h3>
          <p className="text-slate-600 max-w-xl">
            Deep dives into our policies, campaign updates, and the Senator's vision for a New Oyo State.
          </p>
        </div>
        <Link 
          to="/blog" 
          className="flex items-center gap-2 text-apc-green font-bold hover:gap-3 transition-all whitespace-nowrap"
        >
          View All Posts <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.slice(0, 3).map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col"
          >
            <Link to={`/blog/${post.id}`} className="block aspect-[16/10] overflow-hidden relative">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-apc-green uppercase tracking-widest border border-white/20">
                {post.category}
              </div>
            </Link>
            
            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
              </div>
              
              <Link to={`/blog/${post.id}`} className="block group/title">
                <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover/title:text-apc-green transition-colors leading-tight">
                  {post.title}
                </h4>
              </Link>
              
              <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
                {post.excerpt}
              </p>
              
              <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-apc-green/10 flex items-center justify-center text-apc-green">
                    <User className="w-3 h-3" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{post.author}</span>
                </div>
                <Link 
                  to={`/blog/${post.id}`} 
                  className="text-apc-green text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Read More <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
