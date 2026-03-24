
import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { DataService } from '../services/dataService';
import { 
  ArrowLeft, 
  ArrowRight,
  Briefcase, 
  MapPin, 
  Clock, 
  Users, 
  Search, 
  Filter, 
  ChevronRight, 
  ChevronDown,
  CheckCircle2, 
  Building2, 
  GraduationCap, 
  X,
  Upload,
  Send,
  Heart,
  Globe,
  Award,
  Zap,
  Star,
  ArrowUpRight,
  Info,
  Bookmark,
  Share2,
  FileCheck
} from 'lucide-react';

const CareerPage: React.FC = () => {
  const [assets, setAssets] = useState(DataService.getSystemAssets());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedLocation, setSelectedLocation] = useState('Ranchi Campus (HQ)');
  const [selectedJobType, setSelectedJobType] = useState('All Types');
  
  const [savedJobs, setSavedJobs] = useState<number[]>([]);
  const [selectedJobDetails, setSelectedJobDetails] = useState<any>(null);
  const [isApplying, setIsApplying] = useState<any>(null);
  const [isReferModalOpen, setIsReferModalOpen] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isReferSuccess, setIsReferSuccess] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const update = () => setAssets(DataService.getSystemAssets());
    window.addEventListener('umu_assets_update', update);
    return () => window.removeEventListener('umu_assets_update', update);
  }, []);

  const categories = ['ALL', 'ACADEMIC', 'TECHNICAL', 'ADMIN', 'RESEARCH'];

  const filteredJobs = useMemo(() => {
    const jobs = assets.jobs || [];
    return jobs.filter((job: any) => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           job.dept.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'ALL' || job.category === selectedCategory;
      const matchesLocation = selectedLocation === 'Ranchi Campus (HQ)' || job.location === selectedLocation;
      const matchesType = selectedJobType === 'All Types' || job.type === selectedJobType;
      
      return matchesSearch && matchesCategory && matchesLocation && matchesType;
    });
  }, [searchTerm, selectedCategory, selectedLocation, selectedJobType, assets.jobs]);

  const scrollToOpenings = () => {
    document.getElementById('openings-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] font-sans flex flex-col selection:bg-brand-100 selection:text-brand-900">
      <header className="h-20 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 lg:px-12 shadow-sm border-b border-slate-100 sticky top-0 z-[60]">
        {/* Left Side: Branding only */}
        <div className="flex items-center space-x-4">
          <Link to="/" className="flex items-center space-x-4 cursor-pointer">
            <div className="w-10 h-10 bg-[#0c1e33] rounded-xl flex items-center justify-center text-white shadow-lg overflow-hidden p-1.5">
               <img src={assets.logo} alt="Logo" className="w-full h-full object-contain brightness-0 invert" />
            </div>
            <div>
              <h1 className="text-sm md:text-base font-black text-slate-900 tracking-tighter uppercase leading-none">{assets.universityName}</h1>
              <p className="text-[8px] font-black text-brand-600 tracking-widest uppercase mt-1">Recruitment Hub</p>
            </div>
          </Link>
        </div>

        {/* Right Side: Back Button and Actions */}
        <div className="flex items-center space-x-3">
          <Link 
            to="/"
            className="hidden md:flex items-center px-5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:text-brand-600 hover:bg-white hover:border-brand-200 transition-all text-[10px] font-black uppercase tracking-widest group"
          >
            <ArrowLeft size={14} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back
          </Link>
          <div className="h-8 w-px bg-slate-100 hidden md:block mx-2"></div>
          <Button onClick={() => setIsReferModalOpen(true)} className="shadow-brand-500/20 px-6 py-2.5 text-[10px] rounded-xl">Refer a Talent</Button>
          
          {/* Mobile Back Link */}
          <Link 
            to="/"
            className="md:hidden p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500"
          >
            <ArrowLeft size={18} />
          </Link>
        </div>
      </header>

      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-slate-900 py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="animate-fade-in text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-white/5 border border-white/10 text-brand-400 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-8">
              <Zap size={12} className="fill-brand-400" /> <span>Work with us</span>
            </div>
            <h2 className="text-6xl lg:text-7xl font-black text-white tracking-tighter mb-8 uppercase leading-[0.9]">
               Find Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">Future Career.</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10 max-w-xl mx-auto">
               Join Jharkhand's leading research-driven university and shape the future of education.
            </p>
            <Button onClick={scrollToOpenings} className="px-12 py-6 text-xs rounded-full shadow-2xl">Explore Global Openings</Button>
          </div>
        </div>
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/10 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 blur-[100px] rounded-full -ml-32 -mb-32"></div>
      </section>

      <section id="openings-section" className="max-w-7xl mx-auto py-24 px-6 lg:px-12 w-full flex-1">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
           <div>
              <p className="text-brand-600 font-black text-[10px] uppercase tracking-[0.4em] mb-2">Opportunities</p>
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Current Vacancies</h3>
           </div>
           <div className="flex items-center p-1.5 bg-slate-100 rounded-2xl overflow-x-auto no-scrollbar shadow-inner">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(cat)} 
                  className={`px-8 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${selectedCategory === cat ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredJobs.map((job: any) => (
            <div key={job.id} className="bg-white rounded-[40px] border border-slate-200 p-8 lg:p-10 flex flex-col justify-between hover:border-brand-400 hover:shadow-premium transition-all group relative overflow-hidden cursor-pointer" onClick={() => setSelectedJobDetails(job)}>
               <div>
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-400 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 shadow-sm border border-slate-100">
                       <Briefcase size={28} />
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 border border-slate-100 px-4 py-2 rounded-2xl">{job.type}</span>
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight leading-none group-hover:text-brand-600 transition-colors">{job.title}</h4>
                  <div className="flex items-center space-x-3 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
                     <span className="text-brand-600 bg-brand-50 px-2 py-1 rounded-lg">{job.dept}</span>
                     <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                     <span>{job.category}</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{job.desc}</p>
               </div>
               <div className="mt-12 pt-8 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Annual Package</p>
                    <p className="text-lg font-black text-slate-900">{job.salary}</p>
                  </div>
                  <Button onClick={(e) => { e.stopPropagation(); setIsApplying(job); }} className="px-10 py-4 rounded-2xl shadow-xl">Apply Now</Button>
               </div>
            </div>
          ))}
          {filteredJobs.length === 0 && (
             <div className="lg:col-span-2 py-32 text-center bg-slate-50 rounded-[48px] border-4 border-dashed border-slate-100">
               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200 shadow-sm">
                 <Search size={32} />
               </div>
               <p className="text-slate-300 font-black uppercase tracking-widest text-sm">No matching positions found.</p>
               <button onClick={() => setSelectedCategory('ALL')} className="mt-4 text-brand-600 font-black text-[10px] uppercase tracking-widest hover:underline">Clear all filters</button>
             </div>
          )}
        </div>
      </section>

      {/* Referral Modal */}
      {isReferModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
           <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setIsReferModalOpen(false)} />
           <div className="relative bg-white w-full max-w-md rounded-[48px] shadow-2xl overflow-hidden animate-slide-up border border-slate-100 my-auto">
              <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-black uppercase tracking-widest leading-none">Refer a Talent</h3>
                  <p className="text-[9px] font-bold text-slate-400 uppercase mt-2 tracking-widest">Help us grow our faculty</p>
                </div>
                <button onClick={() => setIsReferModalOpen(false)} className="p-2.5 bg-white/10 rounded-xl hover:bg-white/20 transition-all"><X size={20} /></button>
              </div>
              
              <div className="p-10">
                {isReferSuccess ? (
                  <div className="text-center py-10 animate-fade-in">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
                      <CheckCircle2 size={40} />
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 mb-2 uppercase">Referral Sent</h4>
                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Thank you for contributing!</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setIsReferSuccess(true); setTimeout(() => { setIsReferModalOpen(false); setIsReferSuccess(false); }, 2000); }} className="space-y-6">
                    <div className="space-y-2">
                       <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Candidate Name</label>
                       <input required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm" placeholder="Full legal name" />
                    </div>
                    <div className="space-y-2">
                       <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Academic Email</label>
                       <input required type="email" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all shadow-sm" placeholder="contact@example.com" />
                    </div>
                    <Button type="submit" className="w-full py-5 rounded-2xl shadow-xl bg-slate-900 mt-4 uppercase text-[10px] tracking-[0.3em]">Authorize Referral</Button>
                  </form>
                )}
              </div>
           </div>
        </div>
      )}

      <footer className="bg-white border-t border-slate-100 py-12 px-6 lg:px-12 text-center">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">© 2024 {assets.universityName.toUpperCase()} • INSTITUTIONAL TALENT ACQUISITION</p>
            <div className="flex items-center space-x-8 text-[9px] font-black text-slate-500 uppercase tracking-widest">
               <span className="hover:text-brand-600 cursor-pointer transition-colors">Privacy Policy</span>
               <span className="hover:text-brand-600 cursor-pointer transition-colors">Equal Opportunity</span>
               <span className="hover:text-brand-600 cursor-pointer transition-colors">Security Audit</span>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default CareerPage;
