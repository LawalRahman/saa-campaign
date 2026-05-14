import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft, Clock, Share2, Globe, Send, Briefcase } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { blogPosts } from '../../data/blogData';

const BlogPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold">Post not found</h2>
        <Link to="/" className="text-apc-green font-bold underline">Go back home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-24">
        {/* Article Header */}
        <section className="relative h-[60vh] min-h-[400px] flex items-end">
          <div className="absolute inset-0">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          </div>
          
          <div className="max-w-4xl mx-auto px-4 md:px-6 w-full pb-16 relative z-10 text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Link to="/#blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium">
                <ArrowLeft className="w-4 h-4" /> Back to Blog
              </Link>
              
              <div className="flex items-center gap-3">
                <span className="bg-apc-green px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {post.category}
                </span>
                <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {post.readTime}
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {post.title}
              </h1>
              
              <div className="flex items-center gap-6 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{post.author}</p>
                    <p className="text-[10px] text-white/60 uppercase tracking-widest">Author</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{post.date}</p>
                    <p className="text-[10px] text-white/60 uppercase tracking-widest">Published</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-20 px-4 md:px-6 max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div 
              className="prose prose-lg prose-slate max-w-none 
              prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900
              prose-p:text-slate-600 prose-p:leading-relaxed
              prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6
              prose-strong:text-slate-900 prose-strong:font-bold"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            <div className="pt-12 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-2">
                <button className="p-3 rounded-full bg-slate-50 text-slate-400 hover:bg-apc-green hover:text-white transition-all">
                  <Globe className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-full bg-slate-50 text-slate-400 hover:bg-apc-green hover:text-white transition-all">
                  <Send className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-full bg-slate-50 text-slate-400 hover:bg-apc-green hover:text-white transition-all">
                  <Briefcase className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-full bg-slate-50 text-slate-400 hover:bg-apc-green hover:text-white transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
              
              <div className="text-sm text-slate-400">
                Last updated: {post.date}
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <h4 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Categories</h4>
              <ul className="space-y-4">
                {['Policy', 'Security', 'Economy', 'Infrastructure', 'Agriculture'].map((cat) => (
                  <li key={cat}>
                    <button className="flex items-center justify-between w-full text-slate-600 hover:text-apc-green transition-colors font-medium">
                      {cat}
                      <span className="text-[10px] bg-white border border-slate-100 px-2 py-0.5 rounded-full text-slate-400">
                        {Math.floor(Math.random() * 5) + 1}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-apc-blue p-8 rounded-[2rem] text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 scale-150">
                <Share2 className="w-48 h-48" />
              </div>
              <h4 className="text-xl font-bold mb-4 relative z-10">Stay Informed</h4>
              <p className="text-white/70 text-sm mb-6 relative z-10 leading-relaxed">
                Join our mailing list to receive the latest policy updates directly.
              </p>
              <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-white/30 mb-3"
              />
              <button className="w-full bg-white text-apc-blue py-3 rounded-xl font-bold text-sm hover:bg-opacity-90 transition-all">
                Subscribe
              </button>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPostPage;
