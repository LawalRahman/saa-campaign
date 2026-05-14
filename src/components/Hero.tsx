
import { motion } from 'framer-motion';
import { ArrowRight , Heart } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Motifs */}
      <div className="absolute inset-0 oyo-pattern -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-apc-blue/5 skew-x-12 transform origin-top-right -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-apc-green/10 text-apc-green rounded-full text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 bg-apc-green rounded-full animate-pulse" />
            Oyo 2027 Aspirant
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1]">
            The Vision for a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-apc-green to-apc-blue">
              New Oyo State
            </span>
          </h1>
          
          <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
            Senator Sharafadeen Alli is leading the movement for progress, security, and prosperity. Together, we can build an Oyo that works for every citizen, from Ibadan to Ogbomoso.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary flex items-center justify-center gap-2">
              Join the Movement <ArrowRight className="w-4 h-4" />
            </button>
            <button className="btn-secondary flex items-center justify-center gap-2">
              Donate Now <Heart className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center gap-6 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-apc-blue flex items-center justify-center text-white text-[10px] font-bold">
                +10k
              </div>
            </div>
            <div className="text-sm">
              <span className="font-bold text-slate-900 block">10,000+ Supporters</span>
              <span className="text-slate-500">Across 33 Local Governments</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-apc-green/20 to-apc-blue/20 rounded-3xl blur-2xl -z-10" />
          <div className="bg-slate-100 rounded-3xl aspect-[4/5] overflow-hidden shadow-2xl border-4 border-white relative">
            {/* Placeholder for Senator's Portrait */}
            <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
               <img src="/assets/senator.png" alt="Senator Sharafadeen Alli" className="w-full h-full object-cover" />
               <div className="absolute bottom-0 w-full p-8 bg-gradient-to-t from-slate-900/80 to-transparent text-white">
                  <h3 className="text-2xl font-bold">Senator Sharafadeen Alli</h3>
                  <p className="text-white/80">Leading with Integrity and Experience</p>
               </div>
            </div>
            {/* Real image would be: <img src="/senator.jpg" className="w-full h-full object-cover" /> */}
          </div>
          
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 max-w-xs"
          >
            <div className="w-12 h-12 bg-apc-green/10 rounded-xl flex items-center justify-center text-apc-green">
              <Heart className="fill-apc-green" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Latest Endorsement</p>
              <p className="text-sm font-bold text-slate-800">Council of Traditional Rulers</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
