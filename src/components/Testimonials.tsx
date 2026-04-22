import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#F8FAFC] border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="mb-16">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-8 h-[1px] bg-indigo-600"></span> Social Proof
          </h3>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight italic">
            Client <span className="text-indigo-600 not-italic">Endorsements.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-slate-200 p-10 relative flex flex-col justify-between group hover:border-indigo-600 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Quote className="w-16 h-16 text-indigo-600" />
              </div>

              <div className="space-y-6 relative z-10">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-indigo-600 text-indigo-600" />
                  ))}
                </div>
                <p className="text-slate-600 font-medium leading-loose italic">
                  "{testimonial.text}"
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-100">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">{testimonial.name}</h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">{testimonial.role}</p>
              </div>
              
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-indigo-600 group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
