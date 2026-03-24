import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DataService } from '../services/dataService';
import { 
  ArrowLeft, 
  Target, 
  Users, 
  Globe, 
  GraduationCap, 
  Sparkles, 
  Trophy, 
  History, 
  Library, 
  Cpu, 
  Scale, 
  MapPin,
  Heart,
  Zap,
  Building2
} from 'lucide-react';

const AboutUniversity: React.FC = () => {
  const [assets, setAssets] = useState(DataService.getSystemAssets());

  useEffect(() => {
    const update = () => setAssets(DataService.getSystemAssets());
    window.addEventListener('umu_assets_update', update);
    return () => window.removeEventListener('umu_assets_update', update);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
         {/* DYNAMIC IMAGE CONSUMED FROM ADMIN SETTINGS */}
         <img 
            src={assets.aboutImage} 
            alt="University Legacy" 
            className="absolute inset-0 w-full h-full object-cover brightness-[0.55] contrast-[1.1] scale-105"
         />
         <div className="absolute inset-0 bg-[#0c1e33]/40 backdrop-blur-[1px]"></div>
         <div className="relative z-10 text-center px-6 max-w-4xl animate-fade-in">
            <Link to="/login" className="inline-flex items-center text-brand-400 font-black text-[10px] uppercase tracking-[0.4em] mb-8 hover:text-white transition-all bg-white/5 px-6 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
               <ArrowLeft size={14} className="mr-2" /> Academic Entrance
            </Link>
            <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight tracking-tighter mb-8 uppercase">
               Our <span className="text-brand-400 underline decoration-brand-500/30 underline-offset-8">Legacy.</span>
            </h1>
         </div>
         <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Stats - Elegant Cards */}
      <section className="max-w-7xl mx-auto -mt-20 relative z-30 px-6">
         <div className="bg-white rounded-[40px] shadow-2xl border border-slate-100 p-10 lg:p-16 grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { val: '12+', label: 'Years of Excellence', icon: History, color: 'text-brand-600 bg-brand-50' },
              { val: '40+', label: 'Degree Programs', icon: Cpu, color: 'text-indigo-600 bg-indigo-50' },
              { val: '100%', label: 'Placement Support', icon: Trophy, color: 'text-emerald-600 bg-emerald-50' },
              { val: '5k+', label: 'Thriving Alumni', icon: Users, color: 'text-orange-600 bg-orange-50' }
            ].map((s, i) => (
              <div key={i} className="text-center group border-r last:border-0 border-slate-50 px-4">
                 <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 ${s.color}`}>
                    <s.icon size={24} />
                 </div>
                 <h4 className="text-4xl font-black text-slate-900 tracking-tighter">{s.val}</h4>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2 leading-none">{s.label}</p>
              </div>
            ))}
         </div>
      </section>

      <section className="py-32 px-6 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-10 animate-fade-in">
               <div className="inline-flex items-center space-x-3 px-5 py-2 bg-brand-50 text-brand-600 rounded-full font-black text-[10px] uppercase tracking-widest border border-brand-100">
                  <Target size={14} /> <span>Institutional Manifesto</span>
               </div>
               <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tighter uppercase">Transforming the <br/> Academic Landscape.</h2>
               
               <div className="space-y-12 pt-4">
                  <div className="flex gap-8 group">
                     <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:rotate-6 transition-transform">
                        <Sparkles size={24} />
                     </div>
                     <div>
                        <h4 className="text-xl font-black text-slate-900 mb-2">Our Vision</h4>
                        <p className="text-slate-500 font-medium text-sm lg:text-base leading-relaxed">To become a world-class center of academic distinction and research leadership.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default AboutUniversity;