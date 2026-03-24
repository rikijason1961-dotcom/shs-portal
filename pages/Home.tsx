
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Briefcase, 
  ShieldCheck, 
  ArrowRight, 
  Globe, 
  Users, 
  Award, 
  BookOpen, 
  ChevronRight,
  Zap,
  MapPin,
  Search,
  Menu,
  X
} from 'lucide-react';
import { Button } from '../components/Button';
import { AuthService } from '../services/authService';
import { DataService } from '../services/dataService';
import { UserRole } from '../types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPortalModal, setShowPortalModal] = useState(false);
  const [stats, setStats] = useState({ students: 0, faculty: 0 });
  const [assets, setAssets] = useState(DataService.getSystemAssets());

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    // Sync assets and stats from local institutional store
    const refreshData = () => {
      setAssets(DataService.getSystemAssets());
      const allUsers = AuthService.getUsers();
      setStats({
        students: allUsers.filter(u => u.role === UserRole.STUDENT).length,
        faculty: allUsers.filter(u => u.role === UserRole.FACULTY).length
      });
    };

    refreshData();
    window.addEventListener('umu_assets_update', refreshData);
    window.addEventListener('storage_update', refreshData);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('umu_assets_update', refreshData);
      window.removeEventListener('storage_update', refreshData);
    };
  }, []);

  const portals = [
    { 
      name: 'Student Portal', 
      role: 'STUDENT', 
      icon: GraduationCap, 
      color: 'bg-brand-600', 
      desc: 'Attendance, Grades, Fees & Curriculum' 
    },
    { 
      name: 'Faculty Desk', 
      role: 'FACULTY', 
      icon: Briefcase, 
      color: 'bg-indigo-600', 
      desc: 'Class Management, Assignments & Materials' 
    },
    { 
      name: 'Admin Command', 
      role: 'ADMIN', 
      icon: ShieldCheck, 
      color: 'bg-slate-900', 
      desc: 'System Governance & Institutional Oversight' 
    }
  ];

  const handlePortalSelect = (role: string) => {
    navigate(`/login?role=${role.toLowerCase()}`);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-100 overflow-x-hidden">
      
      {/* Dynamic Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 lg:px-12 py-4 ${isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-premium' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
           <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => navigate('/')}>
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1 group-hover:rotate-12 transition-transform shadow-lg overflow-hidden">
                 <img src={assets.logo} alt="Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h2 className={`font-black text-sm tracking-tighter leading-none uppercase text-slate-900`}>{assets.universityName.split(' ')[0]}</h2>
                <p className="text-[8px] font-black text-brand-600 tracking-widest uppercase mt-1">University System</p>
              </div>
           </div>

           <div className="hidden lg:flex items-center space-x-8">
              {['Academics', 'Admissions', 'About', 'Research', 'Careers'].map(link => (
                <Link key={link} to={`/${link.toLowerCase()}`} className="text-[11px] font-black uppercase tracking-widest text-slate-500 hover:text-brand-600 transition-colors">{link}</Link>
              ))}
           </div>

           <Button onClick={() => setShowPortalModal(true)} className="px-8 py-3 text-[10px] rounded-2xl shadow-xl hover:scale-105 transition-all">
              <Zap size={14} className="mr-2 fill-white" /> ERP Access
           </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
         <div className="absolute inset-0 z-0">
            <img 
              src={assets.loginImage} 
              className="w-full h-full object-cover brightness-[0.95] contrast-[1.05]"
              alt="Campus"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
         </div>

         <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 relative z-10">
            <div className="max-w-2xl animate-fade-in">
               <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-brand-50 border border-brand-100 text-brand-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm">
                  <Award size={14} /> <span>A Grade University Accredited</span>
               </div>
               <h1 className="text-6xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] uppercase mb-8">
                  {assets.universityName.split(' ')[0]} <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">Futures.</span>
               </h1>
               <p className="text-lg text-slate-500 font-medium leading-relaxed mb-12 max-w-lg">
                  Empowering the next generation of innovators with industry-aligned degrees, state-of-the-art labs, and a global placement network.
               </p>
               <div className="flex flex-wrap gap-4">
                  <Button onClick={() => setShowPortalModal(true)} className="px-12 py-6 text-xs rounded-[24px] shadow-2xl">Enter Digital Campus <ArrowRight size={18} className="ml-2" /></Button>
                  <button onClick={() => navigate('/admissions')} className="px-10 py-6 bg-white border border-slate-200 text-slate-600 rounded-[24px] font-black text-[10px] uppercase tracking-widest shadow-sm hover:bg-slate-50 transition-all">Explore Admissions</button>
               </div>
            </div>
         </div>
      </section>

      {/* Portal Selection Section (Visual Choice) */}
      <section className="py-32 bg-slate-50 border-y border-slate-200 px-6 lg:px-12 relative">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
               <p className="text-brand-600 font-black text-[10px] uppercase tracking-[0.4em] mb-4">Unified Ecosystem</p>
               <h2 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter uppercase">Access {assets.universityName}.</h2>
               <div className="h-1.5 w-24 bg-brand-500 rounded-full mx-auto mt-6"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {portals.map((portal, i) => (
                 <div 
                    key={i} 
                    onClick={() => handlePortalSelect(portal.role)}
                    className="bg-white rounded-[48px] p-10 lg:p-12 border border-slate-200 shadow-premium hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer group relative overflow-hidden"
                 >
                    <div className={`w-20 h-20 rounded-3xl ${portal.color} text-white flex items-center justify-center mb-10 shadow-lg group-hover:rotate-12 transition-transform duration-500`}>
                       <portal.icon size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-4">{portal.name}</h3>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed mb-10">{portal.desc}</p>
                    <div className="flex items-center text-brand-600 font-black text-[10px] uppercase tracking-widest">
                       Secure Login <ChevronRight size={16} className="ml-1 group-hover:translate-x-2 transition-transform" />
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Quick Footer */}
      <footer className="bg-[#0c1e33] py-20 px-6 lg:px-12 text-white">
         <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-12">
            <div className="text-center lg:text-left">
               <h2 className="text-2xl font-black mb-4 uppercase">{assets.universityName}</h2>
               <p className="text-slate-400 text-sm max-w-xs">Building legacies through ethics and innovation.</p>
            </div>
         </div>
         <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] text-center">
            © 2024 {assets.universityName.toUpperCase()} • ALL RIGHTS RESERVED
         </div>
      </footer>

      {/* Selection Modal */}
      {showPortalModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
           <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setShowPortalModal(false)} />
           <div className="relative bg-white w-full max-w-4xl rounded-[64px] shadow-2xl p-12 lg:p-20 overflow-hidden animate-slide-up border border-slate-100 my-auto">
              <button onClick={() => setShowPortalModal(false)} className="absolute top-10 right-10 p-3 text-slate-400 hover:bg-slate-100 rounded-full transition-all">
                <X size={24} />
              </button>
              <div className="text-center mb-16">
                 <h3 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Select Your Portal</h3>
                 <p className="text-slate-500 font-medium mt-2">Enter the ERP system based on your academic role.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {portals.map((p, i) => (
                  <button 
                    key={i} 
                    onClick={() => handlePortalSelect(p.role)}
                    className="flex flex-col items-center p-10 bg-slate-50 rounded-[40px] hover:bg-slate-900 hover:text-white transition-all group border border-slate-100"
                  >
                     <div className={`w-16 h-16 rounded-2xl ${p.color} text-white flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                        <p.icon size={30} />
                     </div>
                     <span className="text-sm font-black uppercase tracking-widest">{p.name}</span>
                  </button>
                ))}
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Home;
