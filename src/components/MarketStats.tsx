import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MARKET_DATA } from '../constants';
import { TrendingUp } from 'lucide-react';

export default function MarketStats() {
  return (
    <section id="market" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="h-[450px] bg-white border border-slate-200 p-10 relative overflow-hidden group">
               <div className="absolute top-10 left-10 z-10">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                    <span className="w-8 h-[1px] bg-indigo-600"></span> Market Performance
                  </h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Kwara Price Index (2020-2024)</p>
               </div>
               
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MARKET_DATA}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 700 }}
                      dy={10}
                    />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ borderRadius: '0', border: '1px solid #e2e8f0', boxShadow: 'none', textTransform: 'uppercase', fontSize: '10px', fontWeight: 'bold' }}
                      itemStyle={{ color: '#4f46e5' }}
                    />
                    <Area 
                      type="stepAfter" 
                      dataKey="price" 
                      stroke="#4f46e5" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorPrice)" 
                    />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-600 mb-6 block">Statistical Analysis</span>
            <h2 className="text-5xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter italic">
              Data-Driven <br />
              <span className="text-indigo-600 not-italic">Advisory.</span>
            </h2>
            <p className="text-slate-600 mb-10 leading-relaxed font-medium">
              Our analysis provides a comprehensive overview of the Kwara property market, ensuring your investments are backed by real-time data and historical performance.
            </p>
            
            <div className="grid grid-cols-2 gap-10">
               <div className="pt-6 border-t border-slate-200">
                  <span className="text-4xl font-black text-slate-900 tracking-tighter">18.5%</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Annual Appreciation</p>
               </div>
               <div className="pt-6 border-t border-slate-200">
                  <span className="text-4xl font-black text-slate-900 tracking-tighter">₦3.2B</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Asset Valuation</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

