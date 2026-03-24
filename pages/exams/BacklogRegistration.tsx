import React, { useState } from 'react';
import { Button } from '../../components/Button';
import { FileText, AlertCircle, CheckCircle2, Info, ArrowRight, ShieldAlert, X, Printer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DataService } from '../../services/dataService';
import { useAuth } from '../../context/AuthContext';

const BacklogRegistration: React.FC = () => {
  const { user } = useAuth();
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const subjects = [
    { code: 'CS102', name: 'Object Oriented Programming', sem: 2, credits: 4, type: 'Theory' },
    { code: 'MA101', name: 'Engineering Mathematics I', sem: 1, credits: 4, type: 'Theory' },
    { code: 'EC101', name: 'Digital Electronics', sem: 3, credits: 3, type: 'Theory' },
    { code: 'CS205', name: 'Operating Systems', sem: 4, credits: 4, type: 'Theory' },
    { code: 'HU201', name: 'Professional Communication', sem: 2, credits: 2, type: 'Practical' },
  ];

  const FEE_PER_SUBJECT = 500;
  const MAX_SUBJECTS = 3;

  const toggleSubject = (code: string) => {
    setSelectedSubjects(prev => {
      if (prev.includes(code)) {
        return prev.filter(c => c !== code);
      }
      if (prev.length >= MAX_SUBJECTS) {
        return prev; // Enforce limit
      }
      return [...prev, code];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSubjects.length === 0 || !user) return;
    setIsSubmitting(true);
    
    // Save to DataService for admit card consumption
    await DataService.submitBacklogRegistration({
      studentId: user.id,
      selectedSubjects: subjects.filter(s => selectedSubjects.includes(s.code))
    });

    setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    const selectedSubjectsData = subjects.filter(s => selectedSubjects.includes(s.code));
    const totalFee = selectedSubjects.length * FEE_PER_SUBJECT;

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6 animate-fade-in">
            <div className="bg-white rounded-[48px] shadow-premium border border-slate-100 p-12 max-w-xl w-full text-center print:hidden">
                <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-lg animate-bounce">
                    <CheckCircle2 size={48} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Application Sent</h2>
                <p className="text-slate-500 font-medium mb-10 leading-relaxed uppercase text-xs tracking-widest">
                    Your backlog examination registration for <span className="text-slate-900 font-black">{selectedSubjects.length} subjects</span> has been recorded. Total payable amount: <span className="text-indigo-600 font-black">₹{totalFee.toLocaleString()}</span>.
                </p>
                <div className="space-y-4">
                    <Button onClick={() => window.print()} className="w-full py-5 rounded-2xl shadow-xl flex items-center justify-center bg-brand-600 hover:bg-brand-700">
                        <Printer size={20} className="mr-2" /> Print Registration Receipt
                    </Button>
                    <Button onClick={() => navigate('/student/exams/admit-card?type=backlog')} variant="outline" className="w-full py-5 rounded-2xl flex items-center justify-center">
                        <FileText size={20} className="mr-2" /> View Backlog Admit Card
                    </Button>
                    <Button onClick={() => navigate('/student/accounts/payment')} variant="outline" className="w-full py-5 rounded-2xl">Proceed to Payment</Button>
                    <button onClick={() => navigate('/')} className="text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-900 transition-colors">Return to Dashboard</button>
                </div>
            </div>

            {/* Printable Receipt (Hidden on screen, visible on print) */}
            <div className="hidden print:block w-full text-slate-900 font-sans p-12">
                <div className="border-4 border-slate-900 p-12 rounded-[40px]">
                    <div className="flex items-center justify-between mb-12 border-b-2 border-slate-200 pb-8">
                        <div className="flex items-center space-x-6">
                            <div className="w-20 h-20 bg-brand-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                                <FileText size={40} />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black tracking-tighter uppercase leading-none mb-1">Usha Martin University</h1>
                                <p className="text-[10px] font-black text-brand-600 uppercase tracking-[0.3em]">Backlog Examination Registration</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Receipt No</p>
                            <p className="text-lg font-black text-slate-900 uppercase tracking-tight">BL-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-12 mb-12">
                        <div className="space-y-4">
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Student Name</p>
                                <p className="text-lg font-black text-slate-900 uppercase">{user?.name}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Father's Name</p>
                                <p className="text-lg font-black text-slate-900 uppercase">{(user as any)?.fatherName || 'Sudhir Kumar Jaiswal'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Enrollment Number</p>
                                <p className="text-lg font-black text-slate-900 uppercase">{(user as any)?.enrollmentNo || 'UMU230012'}</p>
                            </div>
                        </div>
                        <div className="space-y-4 text-right">
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Program</p>
                                <p className="text-lg font-black text-slate-900 uppercase">{(user as any)?.program || 'B.Tech CSE'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Batch / Year</p>
                                <p className="text-lg font-black text-slate-900 uppercase">{(user as any)?.batch || '2023-27'} / Sem {user?.semester || '1'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Registration Date</p>
                                <p className="text-lg font-black text-slate-900 uppercase">{new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mb-12">
                        <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-100 pb-2">Registered Subjects</h3>
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-slate-50">
                                    <th className="py-4 px-6 text-left text-[10px] font-black uppercase tracking-widest border-r border-slate-200">Code</th>
                                    <th className="py-4 px-6 text-left text-[10px] font-black uppercase tracking-widest border-r border-slate-200">Subject Name</th>
                                    <th className="py-4 px-6 text-center text-[10px] font-black uppercase tracking-widest">Semester</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {selectedSubjectsData.map((sub) => (
                                    <tr key={sub.code}>
                                        <td className="py-4 px-6 text-[11px] font-black text-slate-900 border-r border-slate-100">{sub.code}</td>
                                        <td className="py-4 px-6 text-[11px] font-bold text-slate-600 uppercase border-r border-slate-100">{sub.name}</td>
                                        <td className="py-4 px-6 text-center text-[11px] font-black text-slate-900">{sub.sem}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-between items-end pt-12 border-t border-slate-100">
                        <div className="space-y-2">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Fee Paid</p>
                            <p className="text-4xl font-black text-slate-900 tracking-tighter">₹{totalFee.toLocaleString()}</p>
                        </div>
                        <div className="text-center space-y-4">
                            <div className="w-48 h-16 border-2 border-slate-100 rounded-2xl flex items-center justify-center italic text-slate-300 font-serif text-xs">Digitally Signed</div>
                            <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Registrar Office</p>
                        </div>
                    </div>

                    <div className="mt-12 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <p className="text-[8px] font-bold text-slate-500 leading-relaxed uppercase text-center">
                            This is a computer-generated registration receipt. No physical signature is required. Please keep this for your records and present it if required during the examination.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Backlog Clearance</h1>
            <p className="text-slate-500 font-medium">Register for supplementary exams to clear pending credits.</p>
          </div>
          <div className="px-6 py-2 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100 flex items-center">
             <Info size={16} className="mr-2" />
             <span className="text-[10px] font-black uppercase tracking-widest">Session: Winter 2024</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Eligible Subjects</h3>
                    <span className="text-[10px] font-black text-slate-400 uppercase">Limit: {MAX_SUBJECTS} Subjects</span>
                </div>
                <div className="divide-y divide-slate-50">
                    {subjects.map((sub) => {
                        const isSelected = selectedSubjects.includes(sub.code);
                        const isMaxReached = selectedSubjects.length >= MAX_SUBJECTS && !isSelected;
                        
                        return (
                          <div 
                              key={sub.code}
                              onClick={() => !isMaxReached && toggleSubject(sub.code)}
                              className={`p-8 flex items-center justify-between transition-all cursor-pointer ${
                                isSelected ? 'bg-indigo-50/50' : isMaxReached ? 'opacity-40 cursor-not-allowed' : 'hover:bg-slate-50'
                              }`}
                          >
                              <div className="flex items-center space-x-6">
                                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isSelected ? 'bg-indigo-600 text-white shadow-lg rotate-3' : 'bg-slate-100 text-slate-400'}`}>
                                      <FileText size={24} />
                                  </div>
                                  <div>
                                      <p className="font-black text-slate-900 text-lg leading-tight">{sub.name}</p>
                                      <div className="flex items-center space-x-4 mt-2">
                                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{sub.code}</p>
                                        <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sem {sub.sem} • {sub.credits} Credits</p>
                                      </div>
                                  </div>
                              </div>
                              <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'border-indigo-600 bg-indigo-600 shadow-lg' : 'border-slate-200'}`}>
                                  {isSelected && <CheckCircle2 size={16} className="text-white" />}
                              </div>
                          </div>
                        );
                    })}
                </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-[32px] p-8 flex items-start space-x-6 text-amber-900">
               <ShieldAlert size={28} className="shrink-0 mt-1" />
               <div>
                  <p className="font-black text-sm uppercase tracking-widest mb-2">Policy Verification Required</p>
                  <p className="text-xs font-medium leading-relaxed opacity-80 uppercase">
                    Backlog registration is restricted to 3 subjects per student. Ensure you select your highest priority papers. Fee once paid is non-refundable and non-transferable.
                  </p>
               </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-slate-900 rounded-[40px] p-10 text-white shadow-2xl sticky top-8 relative overflow-hidden">
               <div className="relative z-10">
                  <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-10">Application Matrix</h3>
                  
                  <div className="space-y-6 mb-10">
                     <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        <span>Selected Count</span>
                        <span className={selectedSubjects.length === MAX_SUBJECTS ? 'text-orange-400' : 'text-white'}>{selectedSubjects.length} / {MAX_SUBJECTS}</span>
                     </div>
                     <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-700 ${selectedSubjects.length === MAX_SUBJECTS ? 'bg-orange-500' : 'bg-indigo-500'}`} 
                          style={{ width: `${(selectedSubjects.length / MAX_SUBJECTS) * 100}%` }}
                        ></div>
                     </div>
                  </div>

                  <div className="space-y-4 mb-12">
                     <div className="flex justify-between text-xs font-bold text-slate-400">
                        <span>Fee per Subject</span>
                        <span className="text-white">₹{FEE_PER_SUBJECT}</span>
                     </div>
                     <div className="flex justify-between text-xs font-bold text-slate-400">
                        <span>Portal Charges</span>
                        <span className="text-emerald-400 italic">WAIVED</span>
                     </div>
                     <div className="pt-6 border-t border-slate-800 flex justify-between items-end">
                        <div>
                           <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Amount</p>
                           <p className="text-4xl font-black tracking-tighter">₹{(selectedSubjects.length * FEE_PER_SUBJECT).toLocaleString()}</p>
                        </div>
                     </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={selectedSubjects.length === 0}
                    isLoading={isSubmitting}
                    onClick={handleSubmit}
                    className="w-full py-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 shadow-xl"
                  >
                    Submit Application <ArrowRight size={18} className="ml-2" />
                  </Button>

                  {selectedSubjects.length === MAX_SUBJECTS && (
                    <p className="text-[9px] font-black text-orange-400 uppercase tracking-widest mt-6 text-center animate-pulse">Max subject limit reached</p>
                  )}
               </div>
               <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 blur-[80px] rounded-full -mr-20 -mt-20"></div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default BacklogRegistration;