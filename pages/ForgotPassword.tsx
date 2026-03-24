import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ArrowLeft, Mail, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate finding user and sending email
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden mesh-bg">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-brand-500/20 rounded-full blur-[120px] animate-pulse-soft"></div>
      </div>

      <div className="w-full max-w-[440px] relative z-10 animate-slide-up">
        <div className="bg-white/95 backdrop-blur-md rounded-[32px] shadow-premium border border-white/40 overflow-hidden">
          <div className="px-10 py-12">
            {!isSubmitted ? (
              <>
                <button 
                  onClick={() => navigate('/login')}
                  className="mb-8 flex items-center text-slate-400 hover:text-brand-600 font-bold text-xs uppercase tracking-widest transition-colors group"
                >
                  <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                  Back to Login
                </button>

                <div className="mb-10 text-center lg:text-left">
                  <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Recover Account</h1>
                  <p className="text-slate-500 text-sm mt-3 font-medium leading-relaxed">
                    Enter your academic email to receive a secure password reset authorization link.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Academic Email</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                      </div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-medium placeholder-slate-300"
                        placeholder="e.g. name@umu.ac.in"
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full py-4 text-lg" 
                    isLoading={isLoading}
                  >
                    Generate Reset Link
                  </Button>
                </form>
              </>
            ) : (
              <div className="text-center animate-fade-in">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-emerald-500/10 rotate-3">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">Email Dispatched!</h2>
                <p className="text-slate-500 font-medium mb-10 leading-relaxed text-sm">
                  Authorization link has been sent to <span className="text-slate-900 font-bold">{email}</span>. 
                  (Simulation: Click the button below to simulate clicking the email link)
                </p>
                
                <div className="space-y-4">
                    <Link 
                    to={`/reset-password?email=${encodeURIComponent(email)}`}
                    className="inline-flex items-center justify-center w-full py-5 bg-brand-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl hover:bg-brand-700 transition-all active:scale-[0.98]"
                    >
                    <ExternalLink size={16} className="mr-2" /> Open Reset Portal
                    </Link>
                    <Link 
                    to="/login"
                    className="inline-flex items-center justify-center w-full py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all"
                    >
                    Return to Login
                    </Link>
                </div>
                
                <p className="mt-8 text-xs text-slate-400 font-bold uppercase tracking-widest">
                  No email? <button onClick={() => setIsSubmitted(false)} className="text-brand-600 hover:underline">Resend dispatch</button>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;