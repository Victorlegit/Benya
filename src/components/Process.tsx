import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../constants';

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="mb-16">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-8 h-[1px] bg-indigo-600"></span> Workflow Transparency
          </h3>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight italic">
            Service <span className="text-indigo-600 not-italic">Integrity.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 p-8 space-y-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-12 h-12 bg-indigo-600 text-white flex items-center justify-center font-black italic">
                0{idx + 1}
              </div>
              
              <div className="space-y-4">
                <p className="text-sm font-bold text-slate-900 uppercase tracking-widest leading-tight">{step.label}</p>
                <div className="h-1 bg-slate-200 w-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${step.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-indigo-600"
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-tighter">
                  <span className="text-indigo-600">Progress</span>
                  <span className="text-slate-400">{step.value}%</span>
                </div>
              </div>
              
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                {idx === 0 && "Technical assessment of requirements and goal setting."}
                {idx === 1 && "Advanced property inspections and structural vetting."}
                {idx === 2 && "Rigorous documentation and title verification process."}
                {idx === 3 && "Final transaction closure and asset delivery."}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

