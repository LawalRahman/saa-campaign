
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const achievements = [
  "Over 20 years of dedicated public service",
  "Architect of key legislative reforms in the Senate",
  "Proven track record of infrastructure development",
  "Voice for the marginalized and youth advocate"
];

const About = () => {
  return (
    <section id="about" className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-apc-green/10 rounded-full blur-3xl -z-10" />
        <div className="bg-slate-50 p-4 rounded-[2rem] border border-slate-100">
           <div className="bg-slate-200 aspect-square rounded-[1.5rem] flex items-center justify-center text-slate-400">
             {/* Bio Image Placeholder */}
             <span className="text-sm font-bold uppercase tracking-widest">Leadership in Action</span>
           </div>
        </div>
        
        {/* Experience Badge */}
        <div className="absolute -bottom-6 right-6 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 text-center">
          <p className="text-4xl font-black text-apc-green">25+</p>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Years Experience</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <h2 className="text-apc-blue font-bold uppercase tracking-widest text-sm">Meet the Senator</h2>
        <h3 className="text-4xl font-bold text-slate-900 leading-tight">
          A Legacy of Service, <br />
          <span className="text-apc-green">A Future for Oyo</span>
        </h3>
        
        <div className="space-y-4 text-slate-600 leading-relaxed">
          <p>
            Senator Sharafadeen Abiodun Alli is a seasoned administrator and legislator with an unwavering commitment to the progress of Oyo State. His journey in public service is defined by a deep-rooted passion for good governance and people-centric leadership.
          </p>
          <p>
            Having served at various levels of government, he understands the unique challenges facing our communities. From the bustling streets of Ibadan to the fertile lands of Oke-Ogun, his vision is to unify the state under a banner of inclusive growth and shared prosperity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          {achievements.map((text) => (
            <div key={text} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-apc-green flex-shrink-0 mt-0.5" />
              <span className="text-sm font-semibold text-slate-700">{text}</span>
            </div>
          ))}
        </div>

        <div className="pt-8">
          <button className="btn-primary">Read Full Biography</button>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
