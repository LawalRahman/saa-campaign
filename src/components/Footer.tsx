
import { Globe, Send, Camera, Briefcase, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-apc-green rounded-lg flex items-center justify-center text-white font-bold text-xl">
                SA
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold leading-none text-white">
                  Senator Alli
                </span>
                <span className="text-[10px] font-semibold tracking-widest uppercase text-apc-green">
                  For Governor 2027
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Building a prosperous, secure, and technologically advanced Oyo State for every citizen. Join the movement today.
            </p>
            <div className="flex gap-4">
              {[Globe, Send, Camera, Briefcase].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-apc-green transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#about" className="hover:text-white transition-colors">About the Senator</a></li>
              <li><a href="#agenda" className="hover:text-white transition-colors">7-Point Agenda</a></li>
              <li><a href="#media" className="hover:text-white transition-colors">Campaign Gallery</a></li>
              <li><a href="#endorsements" className="hover:text-white transition-colors">Endorsements</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Resources</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Press Kit</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Volunteer Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Donation Transparency</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Campaign Office</h4>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              No. 15 APC Secretariat Road,<br />
              Ibadan, Oyo State,<br />
              Nigeria.
            </p>
            <p className="text-sm font-bold text-apc-green">
              +234 (0) 800-ALLI-2027
            </p>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">
            © 2026 Senator Sharafadeen Alli Campaign Organization. All Rights Reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all group"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
