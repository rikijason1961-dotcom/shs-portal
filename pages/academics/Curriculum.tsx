import React, { useState, useEffect } from 'react';
import { Book, Download, FileText, CheckCircle2, ListChecks, GraduationCap, Clock, ShieldCheck, HelpCircle, X, Printer } from 'lucide-react';
import { DataService, AVAILABLE_SUBJECTS } from '../../services/dataService';
import { useAuth } from '../../context/AuthContext';
import { RegistrationStatus } from '../../types';

const Curriculum: React.FC = () => {
  const { user } = useAuth();
  const [registration, setRegistration] = useState<any>(null);
  const [previewSubject, setPreviewSubject] = useState<any>(null);

  useEffect(() => {
    const loadReg = async () => {
        if (user) {
            const reg = await DataService.getStudentRegistration(user.id);
            setRegistration(reg);
        }
    };
    loadReg();
  }, [user]);

  const courses = AVAILABLE_SUBJECTS.map(s => {
    const isRegistered = registration?.selectedSubjects.includes(s.code);
    const regStatus = isRegistered ? registration.status : 'NOT_SELECTED';
    
    return {
        ...s,
        regStatus,
        status: s.code === 'CS304' || s.code === 'HU301' ? 'COMPLETED' : 'PENDING'
    };
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Degree Curriculum</h1>
          <p className="text-slate-500 font-medium">B.Tech - Computer Science & Engineering (2021-25)</p>
        </div>
        <button 
            onClick={() => setPreviewSubject({ name: 'Full Degree Curriculum', code: 'B.TECH-CSE', type: 'PROGRAM SCHEME' })}
            className="flex items-center px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all"
        >
          <Printer size={16} className="mr-2" /> Preview & Print Scheme
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mr-4">
                <Book size={24} />
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Credits</p>
                <p className="text-2xl font-black text-slate-900">160</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mr-4">
                <CheckCircle2 size={24} />
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Earned Credits</p>
                <p className="text-2xl font-black text-slate-900">92</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mr-4">
                <GraduationCap size={24} />
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Session Status</p>
                <p className="text-xl font-black text-slate-900">{registration?.status || 'AWAITING REG'}</p>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Semester VI - Academic Audit</h3>
            <div className="flex space-x-2">
                <span className="px-4 py-1.5 bg-brand-600 text-white rounded-full text-[10px] font-black uppercase">Active Session</span>
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="bg-white border-b border-slate-50">
                        <th className="p-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Subject Code</th>
                        <th className="p-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Title</th>
                        <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Credits</th>
                        <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Reg. Status</th>
                        <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Completion</th>
                        <th className="p-8"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {courses.map((c, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors group">
                            <td className="p-8 font-black text-slate-900">{c.code}</td>
                            <td className="p-8">
                                <p className="font-bold text-slate-700">{c.name}</p>
                                <p className="text-[8px] font-black text-slate-400 uppercase mt-1 tracking-widest">{c.type}</p>
                            </td>
                            <td className="p-8 text-center font-black text-brand-600">{c.credits}</td>
                            <td className="p-8 text-center">
                                <div className="flex justify-center">
                                    {c.regStatus === RegistrationStatus.APPROVED ? (
                                        <div className="flex items-center text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                                            <ShieldCheck size={12} className="mr-1.5" />
                                            <span className="text-[9px] font-black uppercase">Approved</span>
                                        </div>
                                    ) : c.regStatus === RegistrationStatus.PENDING ? (
                                        <div className="flex items-center text-orange-600 bg-orange-50 px-3 py-1 rounded-lg border border-orange-100">
                                            <Clock size={12} className="mr-1.5" />
                                            <span className="text-[9px] font-black uppercase">Pending</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center text-slate-400 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">
                                            <HelpCircle size={12} className="mr-1.5" />
                                            <span className="text-[9px] font-black uppercase">Not Selected</span>
                                        </div>
                                    )}
                                </div>
                            </td>
                            <td className="p-8 text-center">
                                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${c.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                    {c.status}
                                </span>
                            </td>
                            <td className="p-8 text-right">
                                <button 
                                    onClick={() => setPreviewSubject(c)}
                                    className="p-2 text-slate-300 group-hover:text-brand-600 transition-colors" 
                                    title="Preview Syllabus"
                                >
                                    <Printer size={18} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>

      {/* Syllabus Preview Modal */}
      {previewSubject && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8 animate-fade-in">
              <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setPreviewSubject(null)} />
              <div className="relative bg-white w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden flex flex-col animate-slide-up border border-slate-100 max-h-[90vh]">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                      <div className="flex items-center gap-3">
                          <div className="p-2 bg-brand-50 text-brand-600 rounded-xl">
                              <Book size={20} />
                          </div>
                          <div>
                              <h3 className="font-black text-slate-900 text-sm">{previewSubject.name}</h3>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Syllabus & Scheme Preview</p>
                          </div>
                      </div>
                      <div className="flex items-center gap-2">
                          <button 
                              onClick={handlePrint}
                              className="flex items-center px-4 py-2 bg-slate-900 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all"
                          >
                              <Printer size={14} className="mr-2" /> Print Syllabus
                          </button>
                          <button onClick={() => setPreviewSubject(null)} className="p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-900 rounded-full transition-all">
                              <X size={20} />
                          </button>
                      </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-12 bg-slate-50">
                      <div className="bg-white shadow-xl rounded-xl p-12 min-h-[1000px] mx-auto max-w-[700px] border border-slate-200 print:shadow-none print:border-none print:p-0 print:m-0 print:max-w-none">
                          <div className="text-center mb-12 border-b-2 border-slate-900 pb-8">
                              <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-2">Usha Martin University</h1>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Academic Curriculum & Syllabus</p>
                          </div>

                          <div className="space-y-10">
                              <div className="grid grid-cols-2 gap-8">
                                  <div>
                                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Subject Code</p>
                                      <p className="text-lg font-black text-slate-900">{previewSubject.code}</p>
                                  </div>
                                  <div className="text-right">
                                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Credits</p>
                                      <p className="text-lg font-black text-brand-600">{previewSubject.credits || 'N/A'}</p>
                                  </div>
                              </div>

                              <div className="space-y-4">
                                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-l-4 border-brand-600 pl-3">Course Objectives</h4>
                                  <p className="text-sm text-slate-600 leading-relaxed">
                                      This course aims to provide students with a comprehensive understanding of {previewSubject.name}. 
                                      By the end of this session, students will be able to apply theoretical concepts to practical problem-solving 
                                      within the domain of {previewSubject.type || 'Engineering'}.
                                  </p>
                              </div>

                              <div className="space-y-6">
                                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-l-4 border-brand-600 pl-3">Detailed Syllabus Units</h4>
                                  <div className="space-y-4">
                                      {[1, 2, 3, 4, 5].map(unit => (
                                          <div key={unit} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                              <p className="text-[10px] font-black text-brand-600 uppercase tracking-widest mb-1">Unit 0{unit}</p>
                                              <p className="text-sm font-bold text-slate-800 mb-2">Advanced Topics in {previewSubject.name} - Part {unit}</p>
                                              <p className="text-xs text-slate-500 leading-relaxed">
                                                  Detailed study of fundamental principles, architectural patterns, and implementation strategies 
                                                  relevant to modern {previewSubject.name} environments.
                                              </p>
                                          </div>
                                      ))}
                                  </div>
                              </div>

                              <div className="space-y-4">
                                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-l-4 border-brand-600 pl-3">Reference Books</h4>
                                  <ul className="list-disc list-inside text-sm text-slate-600 space-y-2 ml-2">
                                      <li>Standard Text for {previewSubject.name} - 5th Edition</li>
                                      <li>Modern Approaches to {previewSubject.type || 'Engineering'} Systems</li>
                                      <li>University Press: Academic Guide to {previewSubject.code}</li>
                                  </ul>
                              </div>

                              <div className="pt-12 mt-12 border-t border-slate-100 flex justify-between items-end">
                                  <div className="space-y-2">
                                      <div className="w-32 h-12 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center italic text-slate-300 text-[10px]">Academic Seal</div>
                                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Dean Academics</p>
                                  </div>
                                  <div className="text-right">
                                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Generated On</p>
                                      <p className="text-[10px] font-bold text-slate-900">{new Date().toLocaleString()}</p>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default Curriculum;