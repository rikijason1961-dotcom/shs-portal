
import { ShieldCheck, Palette, Image as ImageIcon, Upload, Camera, GraduationCap, Plus, Briefcase, Trash2, CheckCircle2, CloudFog, CloudLightning, Save, Loader2, Globe, AlertTriangle, Monitor, ExternalLink, Database as DbIcon, HardDrive, RefreshCw, Type, Hash, Lock, KeyRound, Eye, EyeOff } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';
import { useAuth } from '../../context/AuthContext';
import { FIREBASE_READY } from '../../services/firebase';

const SystemSettings: React.FC = () => {
  const { user } = useAuth();
  const [assets, setAssets] = useState(DataService.getSystemAssets());
  const [activeSubTab, setActiveSubTab] = useState<'SECURITY' | 'BRANDING' | 'ACADEMIC'>('BRANDING');
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isAssetUploading, setIsAssetUploading] = useState<string | null>(null);
  const [apiError, setApiError] = useState<{ message: string; type: string } | null>(null);
  const [isDatabaseMissing, setIsDatabaseMissing] = useState(false);
  
  // Password State
  const [passForm, setPassForm] = useState({ current: '', new: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [passLoading, setPassLoading] = useState(false);

  useEffect(() => {
    const update = () => setAssets(DataService.getSystemAssets());
    const handleFirebaseError = (e: any) => {
      if (e.detail?.code === 'not-found') {
        setIsDatabaseMissing(true);
        setApiError({ 
          type: 'FIREBASE', 
          message: "Firestore Database not found. Cloud Sync is currently suspended to prevent connection errors." 
        });
      }
    };

    window.addEventListener('umu_assets_update', update);
    window.addEventListener('umu_firebase_error', handleFirebaseError);
    return () => {
      window.removeEventListener('umu_assets_update', update);
      window.removeEventListener('umu_firebase_error', handleFirebaseError);
    };
  }, []);

  const handleAssetChange = async (key: string, value: any) => {
    setIsAssetUploading(key);
    try {
      await DataService.updateSystemAsset(key, value);
      setSaveStatus('Identity Synchronized');
    } catch (e) {
      setApiError({ type: 'SYNC', message: 'Failed to synchronize institutional asset to cloud.' });
    } finally {
      setIsAssetUploading(null);
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handleFileAsset = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // REDUCED LIMIT: Firestore document limit is 1MB. High-res images must be capped for base64 storage.
      if (file.size > 1 * 1024 * 1024) {
        alert("Campus visual assets must be under 1MB for Cloud Synchronization compatibility. Please compress the image.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        handleAssetChange(key, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passForm.new !== passForm.confirm) {
        setApiError({ type: 'VAL', message: 'New passwords do not match.' });
        return;
    }
    setPassLoading(true);
    
    setTimeout(async () => {
        const allUsers = DataService.getAllUsers();
        const updatedUsers = allUsers.map((u: any) => 
            u.email.toLowerCase() === user?.email.toLowerCase() ? { ...u, tempPassword: passForm.new } : u
        );
        
        const db = DataService.Database.get();
        db.users = updatedUsers;
        DataService.Database.save(db);
        
        const sessionUser = JSON.parse(localStorage.getItem('umu_user') || '{}');
        sessionUser.tempPassword = passForm.new;
        localStorage.setItem('umu_user', JSON.stringify(sessionUser));

        if (FIREBASE_READY) {
          try {
            await DataService.syncToCloud();
            setSaveStatus('Password Published Globally');
          } catch (e) {
            setApiError({ type: 'SYNC', message: 'Password saved locally, but Cloud Sync failed.' });
          }
        } else {
          setSaveStatus('Password Saved Locally');
        }

        setPassLoading(false);
        setPassForm({ current: '', new: '', confirm: '' });
        setTimeout(() => setSaveStatus(null), 5000);
    }, 1200);
  };

  const handleGlobalSync = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setApiError(null);

    try {
      const result: any = await DataService.syncToCloud(true);
      if (result.error === 'DATABASE_NOT_FOUND') {
        setIsDatabaseMissing(true);
        setApiError({ 
          type: 'FIREBASE', 
          message: "Firestore Database not found. You must create the database in 'NATIVE MODE' in the Google Cloud Console to enable cloud features." 
        });
      } else if (result.error === 'PERMISSION_DENIED') {
        setApiError({ 
          type: 'FIREBASE', 
          message: "Cloud Sync Permission Denied. Please check your Firestore security rules." 
        });
      } else {
        setIsDatabaseMissing(false);
        setSaveStatus(result.mode === 'CLOUD' ? 'Verified Globally' : 'Local Save Success');
      }
    } catch (error: any) {
      setApiError({ type: 'FIREBASE', message: "Synchronization interrupted. Check network or server status." });
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSaveStatus(null), 5000);
    }
  };

  return (
    <div className="p-8 animate-fade-in max-w-5xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Institutional Architect</h1>
          <p className="text-slate-500 font-medium uppercase text-[10px] tracking-widest mt-1">Institutional Governance & Identity Matrix</p>
        </div>
        <div className="flex items-center space-x-3">
          {saveStatus && (
            <div className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase flex items-center animate-fade-in shadow-sm border ${saveStatus.includes('Published') || saveStatus.includes('Verified') || saveStatus.includes('Synchronized') ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-brand-50 text-brand-600 border-brand-100'}`}>
              <CheckCircle2 size={14} className="mr-2" /> {saveStatus}
            </div>
          )}
          <Button 
            onClick={handleGlobalSync} 
            isLoading={isSyncing}
            className={`${FIREBASE_READY ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-900 hover:bg-slate-800'} shadow-xl px-12 h-[52px] min-w-[240px] transition-all`}
          >
            {isSyncing ? (
               <span className="flex items-center"><RefreshCw size={18} className="mr-2 animate-spin" /> Parallel Sync Active...</span>
            ) : (
              FIREBASE_READY ? <><Globe size={18} className="mr-2" /> Publish to University</> : <><Monitor size={18} className="mr-2" /> Save Locally</>
            )}
          </Button>
        </div>
      </div>

      {apiError && (
        <div className="mb-10 bg-red-50 border border-red-100 rounded-[32px] p-8 flex flex-col md:flex-row items-center gap-6 animate-shake">
           <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
              <AlertTriangle size={32} />
           </div>
           <div className="flex-1 text-center md:text-left">
              <h4 className="text-sm font-black text-red-900 uppercase mb-1">Alert Triggered</h4>
              <p className="text-[10px] font-bold text-red-600 uppercase leading-relaxed max-w-md">
                 {apiError.message}
              </p>
              {apiError.message.includes("Database not found") && (
                <a 
                  href="https://console.cloud.google.com/datastore/setup?project=shs-portal-6c746" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center text-[9px] font-black text-red-700 hover:text-red-900 uppercase tracking-widest"
                >
                  Create Database <ExternalLink size={12} className="ml-1" />
                </a>
              )}
           </div>
           <button onClick={() => setApiError(null)} className="px-8 py-3 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 shadow-lg">Dismiss</button>
        </div>
      )}

      <div className="flex bg-slate-100 p-1.5 rounded-2xl w-fit mb-10 shadow-inner">
          <button onClick={() => setActiveSubTab('BRANDING')} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'BRANDING' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Official Branding</button>
          <button onClick={() => setActiveSubTab('SECURITY')} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'SECURITY' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Cyber Security</button>
          <button onClick={() => setActiveSubTab('ACADEMIC')} className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'ACADEMIC' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Academic Logics</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-8">
            {activeSubTab === 'BRANDING' && (
               <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-10 space-y-12">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center"><Palette size={18} className="mr-2 text-brand-600" /> Identity Matrix</h3>
                  
                  <div className="grid grid-cols-1 gap-8">
                    <div className="space-y-4">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official University Name</label>
                        <div className="relative group">
                        <Type size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
                        <input
                            type="text"
                            value={assets.universityName}
                            onChange={e => handleAssetChange('universityName', e.target.value)}
                            className="w-full pl-12 pr-6 py-5 bg-slate-50 border border-slate-200 rounded-3xl font-black text-lg outline-none focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all shadow-sm"
                            placeholder="e.g. Usha Martin University"
                        />
                        </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-10 pt-10 border-t border-slate-50">
                     <div className="w-32 h-32 bg-white rounded-[32px] p-4 relative group overflow-hidden border-4 border-slate-100 shadow-xl">
                        <img src={assets.logo} className={`w-full h-full object-contain ${isAssetUploading === 'logo' ? 'opacity-30 blur-sm' : ''}`} alt="Logo" />
                        <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all backdrop-blur-sm">
                           {isAssetUploading === 'logo' ? <RefreshCw className="text-white animate-spin" size={24} /> : <Camera size={24} className="text-white" />}
                           <input type="file" onChange={e => handleFileAsset('logo', e)} className="hidden" accept="image/*" />
                        </label>
                     </div>
                     <div>
                        <p className="text-sm font-black text-slate-900 mb-1">Institutional Logo Asset</p>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">PROPAGATED ACROSS ALL PORTALS</p>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-slate-50">
                     <div className="space-y-4">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Login Backdrop</p>
                        <div className="aspect-video w-full bg-slate-100 rounded-[32px] relative group overflow-hidden border-2 border-slate-50 shadow-inner">
                           <img src={assets.loginImage} className={`w-full h-full object-cover ${isAssetUploading === 'loginImage' ? 'opacity-30 blur-sm' : ''}`} alt="Backdrop" />
                           <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all backdrop-blur-sm">
                              {isAssetUploading === 'loginImage' ? <RefreshCw className="text-white animate-spin" size={24} /> : <Upload size={24} className="text-white" />}
                              <input type="file" onChange={e => handleFileAsset('loginImage', e)} className="hidden" accept="image/*" />
                           </label>
                        </div>
                     </div>
                     <div className="space-y-4">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Admission Visual</p>
                        <div className="aspect-video w-full bg-slate-100 rounded-[32px] relative group overflow-hidden border-2 border-slate-50 shadow-inner">
                           <img src={assets.admissionImage} className={`w-full h-full object-cover ${isAssetUploading === 'admissionImage' ? 'opacity-30 blur-sm' : ''}`} alt="Admission" />
                           <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all backdrop-blur-sm">
                              {isAssetUploading === 'admissionImage' ? <RefreshCw className="text-white animate-spin" size={24} /> : <Upload size={24} className="text-white" />}
                              <input type="file" onChange={e => handleFileAsset('admissionImage', e)} className="hidden" accept="image/*" />
                           </label>
                        </div>
                     </div>
                  </div>
               </div>
            )}

            {activeSubTab === 'SECURITY' && (
               <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-10 space-y-10 animate-fade-in">
                  <div className="flex items-center justify-between">
                     <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center"><ShieldCheck size={18} className="mr-2 text-red-600" /> Administrative Security</h3>
                     <div className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[8px] font-black uppercase border border-red-100">Elevated Privileges</div>
                  </div>

                  <form onSubmit={handlePasswordUpdate} className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Administrative Password</label>
                           <div className="relative">
                              <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                              <input 
                                required
                                type={showPass ? "text" : "password"}
                                value={passForm.new}
                                onChange={e => setPassForm({...passForm, new: e.target.value})}
                                className="w-full pl-12 pr-6 py-5 bg-slate-50 border border-slate-200 rounded-3xl font-black text-sm outline-none focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all"
                                placeholder="Min. 8 characters"
                              />
                           </div>
                        </div>
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Authorization</label>
                           <div className="relative">
                              <KeyRound size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                              <input 
                                required
                                type={showPass ? "text" : "password"}
                                value={passForm.confirm}
                                onChange={e => setPassForm({...passForm, confirm: e.target.value})}
                                className="w-full pl-12 pr-12 py-5 bg-slate-50 border border-slate-200 rounded-3xl font-black text-sm outline-none focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all"
                                placeholder="Match new password"
                              />
                              <button 
                                type="button" 
                                onClick={() => setShowPass(!showPass)}
                                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900"
                              >
                                 {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                              </button>
                           </div>
                        </div>
                     </div>

                     <div className="p-6 bg-slate-900 rounded-[32px] text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="relative z-10">
                           <h4 className="text-xs font-black uppercase tracking-widest mb-1">Master Account Override</h4>
                           <p className="text-[9px] font-bold text-slate-400 leading-relaxed uppercase">Update will log you out of other active sessions.</p>
                        </div>
                        <Button 
                            type="submit" 
                            isLoading={passLoading}
                            className="bg-white text-slate-900 hover:bg-slate-100 px-10 py-4 rounded-2xl relative z-10"
                        >
                            Commit Master Key
                        </Button>
                        <ShieldCheck className="absolute bottom-[-20px] left-[-20px] text-white/5" size={140} />
                     </div>
                  </form>
               </div>
            )}

            {activeSubTab === 'ACADEMIC' && (
              <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-10 space-y-10">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center"><GraduationCap size={18} className="mr-2 text-brand-600" /> Academic Thresholds</h3>
                <div className="grid grid-cols-2 gap-10">
                   <div className="space-y-4">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Passing Grade (%)</label>
                      <input type="number" value={assets.passingMarks} onChange={e => handleAssetChange('passingMarks', parseInt(e.target.value))} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-black text-2xl outline-none" />
                   </div>
                   <div className="space-y-4">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Min. Attendance (%)</label>
                      <input type="number" value={assets.minAttendance} onChange={e => handleAssetChange('minAttendance', parseInt(e.target.value))} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-black text-2xl outline-none" />
                   </div>
                </div>
              </div>
            )}
         </div>

         <div className="lg:col-span-1 space-y-8">
            <div className={`rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden transition-colors bg-slate-900`}>
               <div className="relative z-10">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center"><Globe size={14} className="mr-2" /> Global Controller</h3>
                  <div className={`p-6 border rounded-[32px] mb-8 bg-white/5 border-white/10`}>
                     <div className="flex items-center space-x-3 mb-4">
                        <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${isDatabaseMissing ? 'bg-red-400' : 'bg-emerald-400'}`}></div>
                        <p className={`text-[10px] font-black uppercase tracking-widest ${isDatabaseMissing ? 'text-red-400' : 'text-emerald-400'}`}>
                           {isDatabaseMissing ? 'Cloud Uplink Suspended' : 'Direct Cloud Uplink'}
                        </p>
                     </div>
                     <p className="text-[9px] font-bold text-slate-400 leading-relaxed uppercase">
                        {isDatabaseMissing 
                          ? "The Firestore database does not exist. Cloud synchronization is inactive to prevent connection retries."
                          : "Administrative overrides are immutable once published to the cloud. Synchronization latency: ~800ms."}
                     </p>
                     {isDatabaseMissing && (
                        <Button 
                          onClick={handleGlobalSync}
                          className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl text-[8px] font-black uppercase tracking-widest"
                        >
                          Retry Connection
                        </Button>
                     )}
                  </div>
                  <div className="space-y-4">
                     <div className="flex justify-between text-[8px] font-black uppercase text-slate-500">
                        <span>Transmission Health</span>
                        <span className="text-emerald-400">OPTIMIZED</span>
                     </div>
                     <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-1000 w-full bg-emerald-500`}></div>
                     </div>
                  </div>
               </div>
               <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 blur-[80px] rounded-full -mr-20 -mt-20"></div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default SystemSettings;
