import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LISTINGS } from '../constants';
import { MapPin, ArrowUpRight, Bed, Bath, Maximize, X, Phone } from 'lucide-react';

export default function Listings() {
  const [selectedProperty, setSelectedProperty] = useState<typeof LISTINGS[0] | null>(null);

  return (
    <section id="properties" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
             <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
               <span className="w-8 h-[1px] bg-indigo-600"></span> Property Catalog
             </h3>
             <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight italic">
               Featured <span className="text-indigo-600 not-italic">Exclusives</span>
             </h2>
          </div>
          <button className="bg-slate-900 text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all flex items-center gap-2">
            View All Properties <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {LISTINGS.map((property, idx) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedProperty(property)}
              className="bg-slate-50 border border-slate-200 group cursor-pointer hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-0 right-0">
                   <span className="px-4 py-2 bg-indigo-600 text-[10px] font-bold uppercase tracking-widest text-white">
                     {property.type}
                   </span>
                </div>
              </div>
              
              <div className="p-8 space-y-4">
                <div className="space-y-1">
                   <h3 className="text-xl font-bold text-slate-900 italic tracking-tight">{property.title}</h3>
                   <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                      <MapPin className="w-3 h-3" />
                      {property.location}
                   </div>
                </div>
                
                <div className="flex gap-4 pt-4 text-slate-500">
                  {property.beds > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-4 h-4" />
                      <span className="text-xs font-bold">{property.beds}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <Bath className="w-4 h-4" />
                    <span className="text-xs font-bold">{property.baths}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Maximize className="w-4 h-4" />
                    <span className="text-xs font-bold">{property.sqft} SQFT</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                   <span className="text-sm font-black text-indigo-600 tracking-wider underline underline-offset-4 decoration-indigo-200">{property.price}</span>
                   <button className="text-[10px] font-black uppercase tracking-widest text-slate-900 flex items-center gap-1 hover:text-indigo-600">
                      Details <ArrowUpRight className="w-3 h-3" />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProperty(null)}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white border border-slate-200 overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white md:text-slate-900 md:bg-slate-50 md:hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:w-1/2 overflow-hidden aspect-video md:aspect-auto">
                <img 
                  src={selectedProperty.image} 
                  alt={selectedProperty.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:w-1/2 p-8 sm:p-12 space-y-8 overflow-y-auto max-h-[70vh] md:max-h-none">
                <div>
                   <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-indigo-600 mb-2">Project Brief</h3>
                   <h2 className="text-3xl font-black italic tracking-tighter text-slate-900 mb-4">{selectedProperty.title}</h2>
                   <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                      <MapPin className="w-4 h-4 text-indigo-500" />
                      {selectedProperty.location}
                   </div>
                </div>

                <div className="grid grid-cols-3 gap-6 py-6 border-y border-slate-100">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pricing</p>
                      <p className="text-lg font-black text-indigo-600 tracking-tight">{selectedProperty.price}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Surface</p>
                      <p className="text-lg font-black text-slate-900 tracking-tight">{selectedProperty.sqft} FT²</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interior</p>
                      <p className="text-lg font-black text-slate-900 tracking-tight">{selectedProperty.beds}B / {selectedProperty.baths}B</p>
                   </div>
                </div>

                <div className="space-y-4">
                   <p className="text-sm font-medium text-slate-600 leading-relaxed italic">
                     "{selectedProperty.description}"
                   </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button className="flex-1 bg-indigo-600 text-white py-4 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-900 transition-all">
                    Inquire Property
                  </button>
                  <a href="tel:08062519461" className="flex-1 border-2 border-slate-100 py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                    <Phone className="w-3 h-3" /> Call Agent
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}


