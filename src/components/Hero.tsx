import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 min-h-[700px]">
        <div className="lg:col-span-7 py-20 flex flex-col justify-center lg:border-r lg:border-slate-200 pr-12 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 -z-0 opacity-50"></div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-widest mb-6 border-l-4 border-indigo-600">
              Kwara's Premier Real Estate Partner
            </span>
            <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 leading-[1.05] mb-6 tracking-tight italic">
              Premium Real Estate<br />
              <span className="text-indigo-600 not-italic">Management.</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-lg font-medium">
              Providing professional consultancy and property management services in Oko Erin and across Kwara State. Trusted by over 500+ satisfied homeowners.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-indigo-600 text-white px-8 py-4 font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-slate-900 transition-all flex items-center gap-2 group">
                Start Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-slate-200 text-slate-800 px-8 py-4 font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-slate-100 transition-all">
                View Catalog
              </button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 pt-12 border-t border-slate-200">
              <div className="flex flex-col">
                <span className="text-4xl font-black text-slate-900 tracking-tighter">120+</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-[0.1em] mt-1">Active Listings</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-slate-900 tracking-tighter">98%</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-[0.1em] mt-1">Satisfaction</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-slate-900 tracking-tighter">5.0</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-[0.1em] mt-1">Google Rating</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-5 bg-white p-12 flex flex-col justify-center relative">
           <div className="absolute inset-x-8 inset-y-12 border-4 border-slate-50 pointer-events-none"></div>
           <div className="relative aspect-[3/4] overflow-hidden group">
              <img
                src="https://picsum.photos/seed/realestate/800/1200"
                alt="Modern Architecture"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-indigo-600/10 mix-blend-multiply group-hover:bg-transparent transition-colors"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-slate-900/90 backdrop-blur-sm text-white">
                 <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-400 mb-2">Current Project</p>
                 <h3 className="text-2xl font-bold italic mb-4">Aiki Annex Residence</h3>
                 <div className="h-1 bg-slate-700 w-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "65%" }}
                      className="h-full bg-indigo-500"
                    />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}

