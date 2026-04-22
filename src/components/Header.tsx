import { Home, Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 h-20 flex items-center shrink-0">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-sm rotate-45 flex items-center justify-center">
            <div className="w-4 h-4 bg-white -rotate-45"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 uppercase">Benya Estate</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-10 text-sm font-semibold uppercase tracking-widest text-slate-500">
          <a href="#properties" className="hover:text-indigo-600 transition-colors">Properties</a>
          <a href="#market" className="hover:text-indigo-600 transition-colors">Insights</a>
          <a href="#process" className="hover:text-indigo-600 transition-colors">Process</a>
          <a href="#book" className="text-indigo-600 border-b-2 border-indigo-600 pb-1">Consultation</a>
        </nav>

        <div className="flex items-center gap-6">
           <a href="tel:08062519461" className="hidden lg:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-900">
              <Phone className="w-4 h-4 text-indigo-600" />
              0806 251 9461
           </a>
           <button className="bg-slate-900 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-indigo-600 transition-all">
             Book Call
           </button>
        </div>
      </div>
    </header>
  );
}

