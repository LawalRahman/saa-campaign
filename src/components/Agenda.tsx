
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Sprout, 
  ShieldCheck, 
  HardHat, 
  Stethoscope, 
  TrendingUp, 
  Users2 
} from 'lucide-react';

const agendaItems = [
  {
    title: "Quality Education",
    desc: "Reforming schools and providing scholarships for Oyo's future leaders.",
    icon: GraduationCap,
    color: "bg-blue-500"
  },
  {
    title: "Agricultural Revolution",
    desc: "Empowering farmers with modern tools and expanding farm-to-market access.",
    icon: Sprout,
    color: "bg-green-600"
  },
  {
    title: "Security for All",
    desc: "Strengthening local security architecture to ensure safety in every community.",
    icon: ShieldCheck,
    color: "bg-red-500"
  },
  {
    title: "Infrastructure Growth",
    desc: "Building sustainable roads, bridges, and energy systems across the state.",
    icon: HardHat,
    color: "bg-orange-500"
  },
  {
    title: "Universal Healthcare",
    desc: "Modernizing primary health centers and ensuring affordable care for all.",
    icon: Stethoscope,
    color: "bg-cyan-500"
  },
  {
    title: "Economic Expansion",
    desc: "Boosting local business through tax incentives and industrial hubs.",
    icon: TrendingUp,
    color: "bg-emerald-600"
  },
  {
    title: "Youth Empowerment",
    desc: "Vocational training and digital skills for the next generation.",
    icon: Users2,
    color: "bg-indigo-600"
  }
];

const Agenda = () => {
  return (
    <section id="agenda" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 mapo-gradient -z-10" />
      
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-apc-green font-bold uppercase tracking-widest text-sm">Our Commitment</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-slate-900">The 7-Point Agenda</h3>
        <p className="text-slate-600 max-w-2xl mx-auto">
          A comprehensive roadmap designed to tackle the most pressing challenges facing Oyo State and unlock our collective potential.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {agendaItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white p-8 rounded-3xl border border-slate-100 hover:border-apc-green/20 transition-all duration-300 hover:shadow-xl hover:shadow-apc-green/5"
          >
            <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-white mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
              <item.icon className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
            <p className="text-slate-600 leading-relaxed text-sm">
              {item.desc}
            </p>
            <button className="mt-6 flex items-center gap-2 text-apc-green font-bold text-sm hover:gap-3 transition-all">
              Learn More <span className="text-xs">→</span>
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Agenda;
