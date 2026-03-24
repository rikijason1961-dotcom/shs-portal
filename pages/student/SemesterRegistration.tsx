
import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, AlertCircle, Clock, Save, ShieldCheck, ChevronRight, ListChecks, Search } from 'lucide-react';
import { Button } from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { DataService } from '../../services/dataService';
import { RegistrationStatus, SemesterRegistration as IReg } from '../../types';

const SemesterRegistration: React.FC = () => {
  const { user } = useAuth();
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [currentReg, setCurrentReg] = useState<IReg | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subjectsPool, setSubjectsPool] = useState<any[]>([]);

  const loadData = async () => {
    if (user) {
      setIsLoading(true);
      const [reg, pool] = await Promise.all([
        DataService.getStudentRegistration(user.id),
        DataService.getSubjects()
      ]);
      setCurrentReg(reg);
      setSubjectsPool(pool);
      if (reg) setSelectedSubjects(reg.selectedSubjects);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    window.addEventListener('umu_reg_update', loadData);
    window.addEventListener('umu_data_update', loadData);
    return () => {
      window.removeEventListener('umu_reg_update', loadData);
      window.removeEventListener('umu_data_update', loadData);
    };
  }, [user]);

  const toggleSubject = (code: string) => {
    if (currentReg?.status === RegistrationStatus.APPROVED || currentReg?.status === RegistrationStatus.PENDING) return;
    setSelectedSubjects(prev => 
      prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
    );
  };

  const handleSubmit = async () => {
    if (!user || selectedSubjects.length === 0) return;
    setIsSubmitting(true);
    await DataService.submitRegistration({
      studentId: user.id,
      studentName: user.name,
      enrollmentNo: (user as any).enrollmentNo || 'UMU_LOCAL',
      semester: (user as any).semester || 1,
      selectedSubjects
    });
    setIsSubmitting(false);
  };

  if (isLoading) return <div className="p-20 text-center animate-pulse text-slate-400 font-black uppercase tracking-widest text-xs">Syncing academic records...</div>;

  return (
    <div className="p-8 animate-fade-in max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Course Selection</h1>
          <p className="text-slate-500 font-medium">Select your subjects for Semester {(user as any)?.semester || '1'} ODD Session.</p>
        </div>
        
        {currentReg && (
          <div className={`px-6 py-3 rounded-2xl border flex items-center space-x-3 ${
            currentReg.status === RegistrationStatus.APPROVED ? 'bg-emerald-50 border-emerald-100 text-emerald-600' :
            currentReg.status === RegistrationStatus.PENDING ? 'bg-orange-50 border-orange-100 text-orange-600' :
            'bg-red-50 border-red-100 text-red-600'
          }`}>
             {currentReg.status === RegistrationStatus.APPROVED ? <ShieldCheck size={20} /> : <Clock size={20} />}
             <span className="text-[10px] font-black uppercase tracking-widest">Status: {currentReg.status}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
              <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                 <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Available Subject Pool</h3>
                 <span className="text-[10px] font-bold text-slate-400">Total Credits: {subjectsPool.reduce((acc, s) => acc + (selectedSubjects.includes(s.code) ? s.credits : 0), 0)}</span>
              </div>
              <div className="divide-y divide-slate-50 min-h-[200px]">
                 {subjectsPool.map((sub) => (
                   <div 
                    key={sub.code} 
                    onClick={() => toggleSubject(sub.code)}
                    className={`p-6 flex items-center justify-between transition-all cursor-pointer ${
                      selectedSubjects.includes(sub.code) ? 'bg-brand-50/50' : 'hover:bg-slate-50'
                    } ${currentReg?.status === RegistrationStatus.APPROVED || currentReg?.status === RegistrationStatus.PENDING ? 'pointer-events-none opacity-80' : ''}`}
                   >
                      <div className="flex items-center space-x-5">
                         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${selectedSubjects.includes(sub.code) ? 'bg-brand-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}>
                            <BookOpen size={20} />
                         </div>
                         <div>
                            <p className="text-sm font-black text-slate-900 leading-none">{sub.name}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mt-1.5 tracking-widest">{sub.code} • {sub.type} • {sub.credits} Credits</p>
                         </div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedSubjects.includes(sub.code) ? 'bg-brand-600 border-brand-600' : 'border-slate-200'}`}>
                         {selectedSubjects.includes(sub.code) && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                      </div>
                   </div>
                 ))}
                 {subjectsPool.length === 0 && (
                   <div className="py-20 text-center">
                      <Search size={40} className="mx-auto text-slate-200 mb-4" />
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-relaxed">The curriculum has not been published <br/> for this semester yet.</p>
                   </div>
                 )}
              </div>
           </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
           <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-8">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">Registration Summary</h3>
              
              <div className="space-y-4 mb-10">
                 <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                    <span>Subjects Ticked</span>
                    <span className="text-slate-900">{selectedSubjects.length}</span>
                 </div>
                 <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-600 transition-all duration-700" style={{ width: `${Math.min(100, (selectedSubjects.length / 5) * 100)}%` }}></div>
                 </div>
              </div>

              {!currentReg || currentReg.status === RegistrationStatus.REJECTED ? (
                <Button 
                  disabled={selectedSubjects.length === 0} 
                  isLoading={isSubmitting} 
                  onClick={handleSubmit}
                  className="w-full py-5 rounded-[20px] shadow-glow"
                >
                   Finalize & Submit <Save size={18} className="ml-2" />
                </Button>
              ) : currentReg.status === RegistrationStatus.PENDING ? (
                <div className="p-6 bg-orange-50 border border-orange-100 rounded-3xl">
                   <div className="flex items-center text-orange-600 font-black text-[10px] uppercase tracking-widest mb-3">
                      <Clock size={16} className="mr-2" /> Verification Pending
                   </div>
                   <p className="text-[10px] font-bold text-orange-800 leading-relaxed uppercase">
                      The university office is currently reviewing your course load. Online attendance logs will unlock automatically upon approval.
                   </p>
                </div>
              ) : (
                <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-3xl">
                   <div className="flex items-center text-emerald-600 font-black text-[10px] uppercase tracking-widest mb-3">
                      <ShieldCheck size={16} className="mr-2" /> Verified & Active
                   </div>
                   <p className="text-[10px] font-bold text-emerald-800 leading-relaxed uppercase">
                      Registration complete. Your profile is now synced with the Digital Attendance System.
                   </p>
                </div>
              )}

              <div className="mt-8 pt-8 border-t border-slate-100">
                 <div className="flex items-start space-x-3 text-slate-400">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <p className="text-[9px] font-bold uppercase leading-relaxed">Changes are not permitted after approval without written permission from the Registrar.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SemesterRegistration;
