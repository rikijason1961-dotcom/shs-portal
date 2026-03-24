
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { AuthService } from '../services/authService';
import { User, Mail, Lock, ShieldCheck, GraduationCap, ArrowRight, Hash, BookOpen, Calendar, Info, CheckCircle2, AlertTriangle } from 'lucide-react';

const Signup: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enrollmentNo: '',
    password: '',
    confirmPassword: '',
    program: 'B.Tech CSE',
    batch: '2024-2028'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const programs = [
    'B.Tech CSE', 'B.Tech Mechanical', 'B.Tech Mining', 'BBA', 'MBA', 'MCA', 'B.Sc Agriculture', 'LLB'
  ];

  const batches = [
    '2024-2028', '2023-2027', '2022-2026', '2024-2026 (Masters)', '2024-2027 (Lateral)'
  ];

  const validatePassword = (pass: string) => {
    const minLength = pass.length >= 8;
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    
    if (!minLength) return "Password must be at least 8 characters long.";
    if (!hasUpper || !hasLower) return "Password must contain both uppercase and lowercase letters.";
    if (!hasNumber) return "Password must contain at least one number.";
    if (!hasSpecial) return "Password must contain at least one special character (e.g. @, #, $).";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // ENROLLMENT FORMAT VALIDATION: SHSXXXXXXX (No Hyphen)
    const enrollmentPattern = /^SHS\d{7}$/i;
    if (!enrollmentPattern.test(formData.enrollmentNo)) {
      setError('Enrollment No. must follow the format "SHS1234567" (e.g., from your admission receipt)');
      return;
    }

    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Confirm password does not match original password.');
      return;
    }
    
    setIsLoading(true);
    
    try {
      await AuthService.register(formData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please use the valid ID from your Admission Form.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden mesh-bg">
      <div className="absolute bottom-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute bottom-1/4 -right-10 w-96 h-96 bg-brand-500/10 rounded-full blur-[120px] animate-pulse-soft"></div>
      </div>

      <div className="w-full max-w-[640px] relative z-10 animate-slide-up">
        <div className="bg-white/95 backdrop-blur-md rounded-[40px] shadow-premium border border-white/40 overflow-hidden">
          <div className="px-10 pt-12 pb-10">
            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center shadow-glow mb-5 rotate-3 hover:rotate-0 transition-transform duration-500">
                <GraduationCap className="h-9 w-9 text-white" />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Student Enrollment</h1>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">SHS Institutional Identity Portal</p>
            </div>

            {error && (
              <div className="mb-8 p-4 rounded-2xl bg-red-50 border border-red-100 flex items-start gap-3 text-red-600 text-xs font-black uppercase tracking-widest animate-shake">
                <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-8 p-6 rounded-[32px] bg-emerald-50 border border-emerald-100 flex items-center gap-4 text-emerald-600 text-xs font-black uppercase tracking-widest animate-fade-in shadow-sm">
                <CheckCircle2 className="h-8 w-8 flex-shrink-0" />
                <div>
                    <p>Account Synchronized!</p>
                    <p className="text-[9px] opacity-70">Redirecting to login gateway...</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <User className="h-4 w-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                    </div>
                    <input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-[20px] focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm shadow-sm"
                      placeholder="e.g. John Smith"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center justify-between">
                    Admission ID
                    <span title="Format: SHS1234567">
                      <Info size={12} className="text-brand-500 cursor-help" />
                    </span>
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Hash className="h-4 w-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                    </div>
                    <input
                      name="enrollmentNo"
                      type="text"
                      required
                      value={formData.enrollmentNo}
                      onChange={handleChange}
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-[20px] focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm uppercase shadow-sm"
                      placeholder="SHS1234567"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Academic Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                  </div>
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-[20px] focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm shadow-sm"
                    placeholder="student@shs.ac.in"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Degree Program</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <BookOpen className="h-4 w-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                    </div>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full pl-12 pr-10 py-4 bg-slate-50 border border-slate-200 rounded-[20px] focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm appearance-none shadow-sm cursor-pointer"
                    >
                      {programs.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Batch Year</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Calendar className="h-4 w-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                    </div>
                    <select
                      name="batch"
                      value={formData.batch}
                      onChange={handleChange}
                      className="w-full pl-12 pr-10 py-4 bg-slate-50 border border-slate-200 rounded-[20px] focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm appearance-none shadow-sm cursor-pointer"
                    >
                      {batches.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Key</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Lock className="h-4 w-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                    </div>
                    <input
                      name="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-[20px] focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm shadow-sm"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Key</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <ShieldCheck className="h-4 w-4 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                    </div>
                    <input
                      name="confirmPassword"
                      type="password"
                      required
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-[20px] focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm shadow-sm"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                 <ShieldCheck size={18} className="text-brand-600 mt-0.5 shrink-0" />
                 <div>
                    <p className="text-[9px] font-black text-slate-900 uppercase tracking-widest mb-1">Signup Requirement</p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase leading-relaxed">Only IDs from the official Admission Receipt are permitted for first-time signup.</p>
                 </div>
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  className="w-full py-5 text-md rounded-[20px] shadow-xl" 
                  isLoading={isLoading}
                  disabled={success}
                >
                  {success ? 'Registry Synchronized' : 'Enroll in ERP System'}
                  {!isLoading && !success && <ArrowRight className="h-5 w-5 ml-2" />}
                </Button>
              </div>
            </form>

            <div className="mt-10 text-center">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                Already registered? {' '}
                <Link to="/login" className="text-brand-600 hover:text-brand-700 hover:underline">
                  Authenticate here
                </Link>
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border-t border-slate-100 px-10 py-6 text-center">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em] leading-relaxed">
              Identity verification is automated. Submitting unregistered IDs will result in access denial.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
