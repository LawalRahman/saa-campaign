import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Biography = () => {
  const milestones = [
    {
      year: "1980s",
      title: "Early Foundations",
      desc: "Born and raised in the heart of Ibadan, Senator Alli's commitment to public service was sparked by his family's legacy of community leadership."
    },
    {
      year: "1990s",
      title: "Educational Excellence",
      desc: "Graduated with honors in Law, setting the stage for a career dedicated to justice and legislative reform."
    },
    {
      year: "2000s",
      title: "Public Service Entry",
      desc: "Served in key administrative roles in Oyo State, gaining deep insights into the challenges of governance and community development."
    },
    {
      year: "2010s",
      title: "Legislative Leadership",
      desc: "Elected to represent his constituency, where he pioneered numerous bills focused on youth empowerment and infrastructure."
    },
    {
      year: "Present",
      title: "The Vision for 2027",
      desc: "Currently serving as a Senator, leading the APC's vision for a modernized, secure, and prosperous Oyo State."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-24">
        {/* Header Section */}
        <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 oyo-pattern opacity-10" />
          <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-apc-green rounded-full text-xs font-bold uppercase tracking-widest"
              >
                The Leader Oyo Needs
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-bold">Biography of <br />Senator Sharafadeen Alli</h1>
              <p className="text-xl text-white/70 max-w-xl">
                A lifetime of service, a legacy of integrity, and a bold vision for the future of Oyo State.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square max-w-md mx-auto lg:ml-auto"
            >
              <div className="absolute -inset-4 bg-apc-green/20 blur-3xl rounded-full" />
              <img 
                src="/assets/senator.png" 
                alt="Senator Sharafadeen Alli" 
                className="w-full h-full object-cover rounded-3xl border-4 border-white/10 shadow-2xl relative z-10"
              />
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="section-padding">
          <div className="text-center mb-16">
            <h2 className="text-apc-green font-bold uppercase tracking-widest text-sm mb-4">Journey to Leadership</h2>
            <h3 className="text-4xl font-bold text-slate-900">A Timeline of Dedication</h3>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
                  <span className="text-4xl font-black text-slate-100 block md:hidden">{item.year}</span>
                  <h4 className="text-2xl font-bold text-slate-900">{item.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
                
                <div className="hidden md:flex items-center justify-center w-24 h-24 bg-apc-blue rounded-full text-white font-bold text-xl flex-shrink-0 shadow-lg shadow-apc-blue/20">
                  {item.year}
                </div>
                
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Core Values Section */}
        <section className="section-padding bg-slate-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-apc-green/5 -skew-x-12 transform origin-top-right" />
          
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h3 className="text-4xl font-bold text-slate-900">Driven by Integrity, <br />Guided by Compassion</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Senator Alli's leadership is founded on three core pillars: transparency, inclusivity, and results. He believes that the true measure of governance is the impact it has on the lives of the most vulnerable citizens.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: Award, label: "Integrity First" },
                    { icon: BookOpen, label: "Lifelong Learning" },
                    { icon: GraduationCap, label: "Youth Advocate" },
                    { icon: Star, label: "Proven Visionary" }
                  ].map((value, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-10 h-10 bg-apc-green/10 rounded-xl flex items-center justify-center text-apc-green">
                        <value.icon className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-slate-800">{value.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img src="/assets/outreach.png" alt="Outreach" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-8">
                  <p className="text-white font-medium italic">"Leadership is about people. If we don't serve the people, we have failed our mandate."</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Biography;
