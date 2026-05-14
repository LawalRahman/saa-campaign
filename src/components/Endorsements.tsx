
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const endorsements = [
  {
    name: "Chief Olusegun Ajayi",
    role: "Community Leader, Ogbomoso",
    text: "Senator Alli has consistently shown that he cares about the grassroots. His track record in the Senate gives us confidence that he will deliver as Governor."
  },
  {
    name: "Dr. Aminat Bello",
    role: "Oyo State Youth Coalition",
    text: "For the first time, we have an aspirant who actually listens to the youth. His digital economy agenda is exactly what Oyo needs right now."
  },
  {
    name: "Alhaji Kareem Yusuf",
    role: "Market Women Association",
    text: "His support for small businesses and market traders has been unparalleled. We are fully behind his vision for a New Oyo."
  }
];

const Endorsements = () => {
  return (
    <section id="endorsements" className="section-padding bg-apc-blue/5">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-apc-blue font-bold uppercase tracking-widest text-sm">Voices of Support</h2>
        <h3 className="text-4xl font-bold text-slate-900">Trusted by Stakeholders</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {endorsements.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-apc-blue/5 border border-white relative"
          >
            <Quote className="w-10 h-10 text-apc-green/20 absolute top-8 right-8" />
            <div className="space-y-6">
              <p className="text-slate-600 italic leading-relaxed">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-xs text-apc-green font-bold uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Endorsements;
