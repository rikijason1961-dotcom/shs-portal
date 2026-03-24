import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { AuthService } from '../services/authService';
import { Lock, ShieldCheck, CheckCircle2, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';

const ResetPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 6) {
      setError('Institutional security requires at least 6 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Credentials mismatch.');
      return;
    }

    setIsLoading(true);
    try {
      await AuthService.resetPassword(email, formData.password);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2500);
    } catch (err: any) {
      setError(err.message || 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden mesh-bg">
      <div className="absolute bottom-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute bottom-1/4 -left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] animate-pulse-soft"></div>
      </div>

      <div className="w-full max-w-[440px] relative z-10 animate-slide-up">
        <div className="bg-white/95 backdrop-blur-md rounded-[32px] shadow-premium border border-white/40 overflow-hidden">
          <div className="px-10 py-12">
            {success ? (
              <div className="text-center animate-fade-in py-10">
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-lg shadow-emerald-500/10 animate-bounce">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">Password Reset!</h2>
                <p className="text-slate-500 font-medium mb-10 leading-relaxed text-sm">
                   Your security credentials have been updated. Redirecting you to the institutional gateway...
                </p>
                <div className="flex justify-center">
                    <div className="w-8 h-8 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-10 text-center">
                  <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                     <ShieldCheck size={32} />
                  </div>
                  <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Set New Password</h1>
                  <p className="text-slate-500 text-sm mt-3 font-medium">
                    Securing account for: <span className="text-brand-600 font-bold">{email}</span>
                  </p>
                </div>

                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-xs font-black uppercase tracking-widest animate-shake">
                    <AlertCircle size={14} className="flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Password</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Lock size={16} className="text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                        </div>
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={formData.password}
                          onChange={(e) => setFormData({...formData, password: e.target.value})}
                          className="w-full pl-11 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm"
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Password</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <CheckCircle2 size={16} className="text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                        </div>
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={formData.confirmPassword}
                          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                          className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold text-sm"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button 
                      type="submit" 
                      className="w-full py-5 text-sm rounded-2xl shadow-xl bg-slate-900" 
                      isLoading={isLoading}
                    >
                      Verify & Update
                    </Button>
                  </div>
                </form>

                <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                   <Link to="/login" className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] hover:text-brand-600 transition-colors">
                      Cancel Request
                   </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;