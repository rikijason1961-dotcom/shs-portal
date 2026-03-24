
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DataService } from '../services/dataService';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  LogIn, 
  BriefcaseBusiness, 
  ShieldCheck, 
  GraduationCap,
  ChevronDown,
  Home,
  UsersRound,
  Info,
  KeyRound,
  Mail,
  ChevronRight,
  ShieldAlert,
  UserPlus,
  BookOpen,
  Briefcase,
  Globe,
  Menu,
  X
} from 'lucide-react';

const Login: React.FC = () => {
  const [view, setView] = useState<'WELCOME' | 'FORM'>('WELCOME');
  const [selectedRole, setSelectedRole] = useState<'STUDENT' | 'FACULTY' | 'ADMIN' | null>(null);
  const [showSignInDropdown, setShowSignInDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [assets, setAssets] = useState(DataService.getSystemAssets());
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Real-time branding sync
  useEffect(() => {
    const updateAssets = () => setAssets(DataService.getSystemAssets());
    window.addEventListener('umu_assets_update', updateAssets);
    return () => window.removeEventListener('umu_assets_update', updateAssets);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSignInDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = () => setShowSignInDropdown(!showSignInDropdown);

  const handleRoleSelect = (role: 'STUDENT' | 'FACULTY' | 'ADMIN') => {
    setSelectedRole(role);
    setView('FORM');
    setShowSignInDropdown(false);
    setError('');
    setIsMobileMenuOpen(false); // Close mobile menu if open
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid institutional credentials');
    } finally {
      setIsLoading(false);
    }
  };

  const navLinks = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Admissions', path: '/admissions', icon: BookOpen },
    { label: 'About', path: '/about', icon: Globe },
    { label: 'Career', path: '/careers', icon: Briefcase },
  ];

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#003d7c] font-sans selection:bg-brand-100">
      
      {/* Header - Fixed Institutional Bar */}
      <header className="h-16 bg-[#003d7c] flex items-center justify-between px-4 lg:px-10 z-[130] shrink-0 border-b border-white/10 shadow-lg">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1.5 shadow-xl overflow-hidden">
             <img src={assets.logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-white font-bold text-sm lg:text-base tracking-tight leading-none uppercase">{assets.universityName}</h1>
            <p className="text-white/70 text-[9px] font-bold uppercase mt-0.5 tracking-widest">Institutional Portal</p>
          </div>
        </div>

        <nav className="flex items-center space-x-1 lg:space-x-2">
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2 mr-2">
                {navLinks.map((link) => (
                    <button 
                        key={link.label}
                        onClick={() => navigate(link.path)} 
                        className="flex items-center text-white/90 hover:text-white text-[11px] font-bold transition-colors px-3 py-1 rounded hover:bg-white/5 uppercase tracking-wider"
                    >
                        <link.icon size={14} className="mr-1.5" /> {link.label}
                    </button>
                ))}
            </div>
            
            {/* Sign In Dropdown */}
            <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={toggleDropdown} 
                  className={`flex items-center text-[10px] sm:text-[11px] font-black transition-all py-2 px-3 sm:px-5 rounded-lg ${showSignInDropdown ? 'bg-white text-[#003d7c] shadow-2xl scale-105' : 'text-white/90 bg-white/5 hover:bg-white/10'}`}
                >
                  <LogIn size={14} className="sm:mr-2" /> 
                  <span className="hidden sm:inline">SIGN IN</span> 
                  <ChevronDown size={12} className={`ml-2 transition-transform ${showSignInDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showSignInDropdown && (
                    <div className="absolute top-full right-0 mt-3 w-64 bg-white rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-100 overflow-hidden animate-fade-in z-[140]">
                        <div className="p-2 space-y-1">
                            {[
                                { id: 'STUDENT', label: 'Student Portal', icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50' },
                                { id: 'FACULTY', label: 'Faculty Desk', icon: BriefcaseBusiness, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                                { id: 'ADMIN', label: 'Admin Command', icon: ShieldCheck, color: 'text-slate-900', bg: 'bg-slate-100' }
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleRoleSelect(item.id as any)}
                                    className="w-full flex items-center p-4 rounded-2xl hover:bg-slate-50 transition-all text-left group"
                                >
                                    <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mr-4 shadow-sm group-hover:scale-110 transition-transform`}>
                                        <item.icon size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-black uppercase tracking-widest text-slate-800">{item.label}</p>
                                        <p className="text-[9px] font-bold text-slate-400">Institutional Access</p>
                                    </div>
                                    <ChevronRight size={14} className="ml-auto text-slate-300 group-hover:text-slate-900 transition-colors" />
                                </button>
                            ))}
                        </div>
                        <div className="bg-slate-50 p-4 border-t border-slate-100">
                             <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest text-center">Identity Management v4.8</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Hamburger for Mobile Nav */}
            <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
            >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </nav>
      </header>

      {/* Mobile Navigation Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-[#001d3d] z-[120] p-6 flex flex-col space-y-2 animate-fade-in overflow-y-auto">
            <p className="text-[9px] font-black text-blue-400 uppercase tracking-[0.3em] mb-4 ml-2">Quick Navigation</p>
            {navLinks.map((link) => (
                <button
                    key={link.label}
                    onClick={() => { navigate(link.path); setIsMobileMenuOpen(false); }}
                    className="w-full flex items-center p-5 rounded-[24px] bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-left group"
                >
                    <div className="w-10 h-10 rounded-xl bg-[#003d7c] flex items-center justify-center mr-4 shadow-lg group-hover:scale-110 transition-transform">
                        <link.icon size={20} className="text-blue-300" />
                    </div>
                    <span className="text-[14px] font-black uppercase tracking-widest">{link.label}</span>
                    <ChevronRight size={16} className="ml-auto text-white/20" />
                </button>
            ))}
            <div className="mt-auto pt-10 text-center opacity-30">
                <p className="text-[9px] font-black text-white uppercase tracking-[0.4em]">Usha Martin University</p>
            </div>
        </div>
      )}

      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Side: Campus Visuals */}
        <div className="flex-1 relative hidden lg:block overflow-hidden">
          <img 
            src={assets.loginImage} 
            alt="Campus Backdrop" 
            className="absolute inset-0 w-full h-full object-cover transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-[#001d3d]/30"></div>
          
          <div className="absolute bottom-16 left-0 right-0 text-center animate-slide-up">
             <div className="inline-block px-12 py-5 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[32px] shadow-2xl">
                <h2 className="text-white text-3xl font-black tracking-[0.2em] uppercase drop-shadow-2xl">{assets.universityName}</h2>
                <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.4em] mt-2">Pioneering Jharkhand's Digital Future</p>
             </div>
          </div>
        </div>

        {/* Right Side: Identity Auth Panel */}
        <div className="w-full lg:w-[500px] bg-gradient-to-b from-[#1e3a5f] to-[#0a1b31] flex flex-col p-8 lg:p-14 relative overflow-y-auto border-l border-white/5 shadow-2xl">
          
          <div className="flex-1 flex flex-col items-center justify-center w-full">
            {view === 'WELCOME' && (
              <div className="text-center animate-fade-in w-full space-y-12">
                <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto shadow-2xl backdrop-blur-md">
                   <UsersRound size={64} className="text-white/30" />
                </div>
                <div className="space-y-4">
                   <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tighter uppercase sm:leading-[0.9]">Institutional <br/> Portal Access</h2>
                   <p className="text-white/40 text-xs sm:text-sm font-medium leading-relaxed">Please use the <span className="text-brand-400 font-black">SIGN IN</span> button in the header <br/> to choose your access level.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                        <p className="text-xl sm:text-2xl font-black text-white">4.8</p>
                        <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mt-1">Version</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                        <p className="text-xl sm:text-2xl font-black text-emerald-400 flex items-center justify-center"><ShieldCheck size={20} className="mr-2" /> SSL</p>
                        <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mt-1">Verified</p>
                    </div>
                </div>
              </div>
            )}

            {view === 'FORM' && selectedRole && (
              <div className="w-full animate-slide-up flex flex-col items-center">
                <div className="relative group">
                    <div className="w-24 sm:w-28 h-24 sm:h-28 bg-white rounded-full p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.4)] mb-6 sm:mb-8 ring-8 ring-white/5 overflow-hidden transition-all group-hover:scale-105">
                    <div className="w-full h-full bg-[#f3f4f6] rounded-full overflow-hidden">
                        <img 
                            src={`https://ui-avatars.com/api/?name=${selectedRole}&background=f3f4f6&color=1a3a5f&length=1`} 
                            alt="Profile" 
                            className="w-full h-full object-cover" 
                        />
                    </div>
                    </div>
                </div>

                <div className="text-center space-y-2 mb-8 sm:mb-12">
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tighter">{assets.universityName}</h2>
                    <p className="text-white/60 text-[10px] sm:text-[11px] font-bold leading-relaxed tracking-wider uppercase">Transforming Global Leaders for Social Change</p>
                </div>

                <form onSubmit={handleSubmit} className="w-full space-y-5">
                  {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-[10px] font-black text-center uppercase tracking-widest flex items-center justify-center animate-shake">
                      <ShieldAlert size={14} className="mr-2" /> {error}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors group-focus-within:text-brand-400">
                        <User size={18} className="text-white/20" />
                      </div>
                      <input
                        type="text"
                        required
                        value={email}
                        autoComplete="off"
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-12 pr-6 py-4 sm:py-5 bg-[#415a77]/30 border border-white/10 rounded-2xl outline-none text-white font-bold text-sm focus:bg-[#415a77]/50 focus:border-brand-500 transition-all placeholder:text-white/20 shadow-inner"
                        placeholder="User Name"
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors group-focus-within:text-brand-400">
                        <Lock size={18} className="text-white/20" />
                      </div>
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-14 py-4 sm:py-5 bg-[#415a77]/30 border border-white/10 rounded-2xl outline-none text-white font-bold text-sm focus:bg-[#415a77]/50 focus:border-brand-500 transition-all placeholder:text-white/20 shadow-inner"
                        placeholder="Password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 space-y-4">
                    <button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full py-4 sm:py-5 bg-white text-[#003d7c] hover:bg-slate-50 rounded-2xl font-black text-[11px] tracking-[0.3em] transition-all shadow-2xl active:scale-[0.98] flex items-center justify-center uppercase"
                    >
                      {isLoading ? 'VERIFYING...' : <><LogIn size={18} className="mr-3" /> SIGN IN</>}
                    </button>
                  </div>
                </form>

                {/* NEW STUDENT SIGNUP LINK */}
                {selectedRole === 'STUDENT' && (
                  <div className="mt-8 text-center animate-fade-in">
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                      New to the ERP? {' '}
                      <Link 
                        to="/signup" 
                        className="text-brand-400 hover:text-white transition-all underline underline-offset-4 decoration-brand-400/30"
                      >
                        Register for Digital ID
                      </Link>
                    </p>
                  </div>
                )}

                <div className="mt-12 pt-10 border-t border-white/5 w-full">
                   <button 
                    onClick={() => setView('WELCOME')}
                    className="flex items-center justify-center text-white/20 hover:text-brand-400 transition-colors text-[9px] font-black uppercase tracking-[0.4em] w-full"
                   >
                     Switch Access Hub
                   </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-auto pt-10 border-t border-white/5 text-center">
            <div className="flex items-center justify-center space-x-3 text-white/30 mb-4 bg-white/5 py-4 px-8 rounded-3xl border border-white/5">
               <Info size={16} className="text-brand-400" />
               <p className="text-[10px] font-bold leading-relaxed">
                Reach <span className="text-white/80 font-black">itsupport@umu.ac.in</span> for access issues.
              </p>
            </div>
            <p className="text-[9px] text-white/10 font-black uppercase tracking-[0.5em]">Digitized Eco-system v4.8.5</p>
          </div>
        </div>
      </div>

      <footer className="h-10 bg-white border-t border-slate-100 flex items-center justify-between px-6 lg:px-10 text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] shrink-0">
        <div className="hidden sm:block">© 2024 {assets.universityName.toUpperCase()} • RANCHI, JHARKHAND</div>
        <div className="sm:hidden">© 2024 {assets.universityAbbreviation || 'UMU'} ERP</div>
        <div className="flex space-x-4 sm:space-x-8">
            <span className="hover:text-brand-600 cursor-pointer">ERP Guide</span>
            <span className="hover:text-brand-600 cursor-pointer">Security</span>
            <span className="hover:text-brand-600 cursor-pointer">Contact</span>
        </div>
      </footer>
    </div>
  );
};

export default Login;
