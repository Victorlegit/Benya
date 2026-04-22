import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, Mail, MessageSquare, ChevronRight, CheckCircle } from 'lucide-react';

export default function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="book" className="py-24 bg-white border-t border-slate-200 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 border-l border-slate-200 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="py-10">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-indigo-600"></span> Consultation
            </h3>
            <h2 className="text-5xl font-black text-slate-900 leading-[1.05] tracking-tighter italic mb-8">
              Schedule Your <br />
              <span className="text-indigo-600 not-italic">Strategic Call.</span>
            </h2>
            <p className="text-slate-600 font-medium mb-12 leading-relaxed max-w-md">
              Engage with our legal and property experts to define your real estate strategy in Kwara State.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-center p-6 bg-slate-50 border border-slate-200 group hover:border-indigo-600 transition-colors">
                <Calendar className="w-5 h-5 text-indigo-600" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900">Synchronized Scheduling</p>
              </div>
              <div className="flex gap-4 items-center p-6 bg-slate-50 border border-slate-200 group hover:border-indigo-600 transition-colors">
                <MessageSquare className="w-5 h-5 text-indigo-600" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900">Expert Legal Advisory</p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white p-10 border border-slate-200 shadow-2xl shadow-slate-200/50 relative h-full"
                >
                  <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid sm:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="ENTER NAME"
                          className="w-full px-0 py-3 bg-transparent border-b-2 border-slate-100 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-200 font-bold uppercase text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</label>
                        <input 
                          required
                          type="email" 
                          placeholder="ENTER EMAIL"
                          className="w-full px-0 py-3 bg-transparent border-b-2 border-slate-100 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-200 font-bold uppercase text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Service Category</label>
                      <select required className="w-full px-0 py-3 bg-transparent border-b-2 border-slate-100 focus:border-indigo-600 outline-none transition-all font-bold uppercase text-sm cursor-pointer appearance-none">
                        <option value="acquisition">Property Acquisition</option>
                        <option value="legal">Legal Verification</option>
                        <option value="management">Management Insights</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Date</label>
                      <input 
                        required
                        type="date" 
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-slate-100 focus:border-indigo-600 outline-none transition-all font-bold uppercase text-sm"
                      />
                    </div>

                    <button type="submit" className="w-full py-5 bg-slate-900 text-white font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 group">
                      Confirm Engagement
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="bg-indigo-600 p-12 border border-indigo-700 shadow-2xl text-white flex flex-col items-center text-center justify-center h-full min-h-[500px] relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -rotate-45 translate-x-10 -translate-y-10" />
                  <CheckCircle className="w-16 h-16 mb-8 text-white" />
                  <h3 className="text-3xl font-black uppercase tracking-tighter italic mb-4">Engagement Confirmed.</h3>
                  <p className="text-indigo-100 font-medium mb-8 max-w-xs leading-loose text-sm uppercase tracking-widest">
                    Your strategic consultation has been scheduled. One of our agents will contact you shortly.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="px-8 py-4 border-2 border-white/20 hover:bg-white hover:text-indigo-600 transition-all text-[10px] font-black uppercase tracking-[0.3em]"
                  >
                    Schedule Another
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}


