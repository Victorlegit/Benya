import { Home, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-24 pb-12 overflow-hidden border-t-8 border-indigo-600">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 mb-20">
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rotate-45 flex items-center justify-center">
                <div className="w-3 h-3 bg-white -rotate-45"></div>
              </div>
              <span className="text-xl font-black tracking-tight text-white uppercase italic">Benya Estate</span>
            </div>
            <p className="text-sm leading-relaxed font-semibold text-slate-400">
              Providing professional consultancy and property management services in Oko Erin and across Kwara State. Trusted by the community for over a decade.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-slate-700 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 transition-all">
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8">
             <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400">HQ Location</h4>
             <ul className="space-y-6">
                <li className="flex gap-4 items-start text-xs font-bold uppercase tracking-widest leading-loose">
                   <MapPin className="w-4 h-4 text-indigo-500 shrink-0 mt-1" />
                   Aiki Annex, Oojere Street,<br /> Oko Erin 240001, Kwara
                </li>
                <li className="flex gap-4 items-center text-xs font-bold uppercase tracking-widest text-white">
                   <Phone className="w-4 h-4 text-indigo-500" />
                   0806 251 9461
                </li>
             </ul>
          </div>

          <div className="lg:col-span-5 space-y-8 bg-slate-800/50 p-8 border border-white/5">
             <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400">Market Bulletin</h4>
             <p className="text-xs font-medium leading-loose text-slate-400">
               Join our exclusive network for quarterly market analysis and premium listing alerts across Kwara's emerging districts.
             </p>
             <form className="flex">
                <input 
                  type="email" 
                  placeholder="SUBSCRIPTION EMAIL"
                  className="flex-1 bg-slate-900 border border-slate-700 px-6 py-4 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-indigo-600"
                />
                <button className="px-8 py-4 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all">
                  Sign In
                </button>
             </form>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
             &copy; 2024 Benya Real Estate Agency. Licensed in Kwara State. GG94+V3V
           </p>
           <div className="flex gap-8 text-[9px] font-black uppercase tracking-[0.3em] text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Legal</a>
           </div>
        </div>
      </div>
    </footer>
  );
}

