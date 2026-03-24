import React, { useState, useEffect } from 'react';
import { Trophy, Award, FileText, ChevronRight, BarChart3, Download, Search, CheckCircle2, X, Printer } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { useAuth } from '../../context/AuthContext';
import { ResultRecord } from '../../types';

const Results: React.FC = () => {
  const { user } = useAuth();
  const [publishedResults, setPublishedResults] = useState<any[]>([]);
  const [studentResult, setStudentResult] = useState<ResultRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [previewData, setPreviewData] = useState<any>(null);

  const loadData = async () => {
    if (!user) return;
    
    // Attempt to filter by user program if available
    const program = (user as any)?.program;
    const data = await DataService.getResults(program);
    setPublishedResults(data);
    
    const myResult = DataService.getStudentMarks(user.id);
    setStudentResult(myResult || null);
    
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('umu_data_update', loadData);
    return () => window.removeEventListener('umu_data_update', loadData);
  }, [user]);

  const handlePreview = (res: any) => {
    setPreviewData(res);
  };

  const handlePrint = () => {
    window.print();
  };

  const semesters = [
    { sem: 'Semester V', sgpa: '8.4', result: 'PASS', date: 'Sept 2024' },
    { sem: 'Semester IV', sgpa: '8.7', result: 'PASS', date: 'Jan 2024' },
    { sem: 'Semester III', sgpa: '7.9', result: 'PASS', date: 'Sept 2023' },
  ];

  const currentMarks = studentResult ? studentResult.subjects.map(s => ({
    subject: s.name,
    internal: `${Math.floor(s.marks * 0.5)}/30`,
    practical: `${Math.floor(s.marks * 0.5)}/20`,
    total: `${s.marks}/50`
  })) : [];

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto print:p-0">
      <div className="flex items-center justify-between mb-10 print:hidden">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Examination Results</h1>
          <p className="text-slate-500 font-medium">Academic performance and historical records.</p>
        </div>
        <div className="bg-brand-600 text-white p-6 rounded-3xl shadow-premium flex items-center space-x-6">
           <div>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Current CGPA</p>
              <p className="text-4xl font-black">8.65</p>
           </div>
           <Award size={48} className="opacity-20" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 print:hidden">
        <div className="lg:col-span-2 space-y-8">
           {/* Official Published Results Section */}
           <div className="bg-slate-900 rounded-[40px] border border-slate-800 shadow-2xl p-10 text-white relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-10">
                   <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center">
                      <FileText size={18} className="mr-2 text-brand-400" /> Official Published Marksheets
                   </h3>
                   <div className="flex items-center space-x-2 text-[8px] font-black text-brand-400 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      Real-time Feed
                   </div>
                </div>
                
                {isLoading ? (
                  <div className="py-10 text-center text-slate-500 font-bold uppercase tracking-widest text-xs animate-pulse">Syncing with Controller Hub...</div>
                ) : (
                  <div className="space-y-4">
                    {/* Show individual student result if it exists and is not in publishedResults */}
                    {studentResult && !publishedResults.find(r => r.id === studentResult.id) && (
                      <div key={studentResult.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-brand-600/20 border border-brand-500/30 rounded-3xl hover:bg-brand-600/30 transition-all group">
                         <div className="flex items-center space-x-5 mb-4 md:mb-0">
                            <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                               <FileText size={22} className="text-white" />
                            </div>
                            <div>
                               <h4 className="font-black text-slate-100 text-lg leading-tight tracking-tight">Semester {studentResult.semester} Provisional Marksheet</h4>
                               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{studentResult.program} • {studentResult.date}</p>
                            </div>
                         </div>
                         <button 
                           onClick={() => handlePreview(studentResult)}
                           className="px-8 py-3 bg-white text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-400 hover:text-slate-900 transition-all shadow-xl active:scale-95 flex items-center justify-center"
                         >
                            Preview & Print <FileText size={14} className="ml-2" />
                         </button>
                      </div>
                    )}

                    {publishedResults.map((res) => (
                      <div key={res.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group">
                         <div className="flex items-center space-x-5 mb-4 md:mb-0">
                            <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                               <FileText size={22} />
                            </div>
                            <div>
                               <h4 className="font-black text-slate-100 text-lg leading-tight tracking-tight">{res.title}</h4>
                               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1.5">{res.program} • Semester {res.semester} • {res.date}</p>
                            </div>
                         </div>
                         <button 
                           onClick={() => handlePreview(res)}
                           className="px-8 py-3 bg-white text-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-brand-400 hover:text-slate-900 transition-all shadow-xl active:scale-95 flex items-center justify-center"
                         >
                            Preview & Print <FileText size={14} className="ml-2" />
                         </button>
                      </div>
                    ))}
                    {publishedResults.length === 0 && !studentResult && (
                      <div className="py-10 text-center border-2 border-dashed border-white/5 rounded-[32px]">
                         <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">No official results published for your program yet.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 blur-[100px] rounded-full -mr-20 -mt-20"></div>
           </div>

           <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm p-10">
              <h3 className="text-sm font-black text-slate-900 mb-10 flex items-center">
                 <BarChart3 size={18} className="mr-2 text-brand-600" /> Internal Marks & Assessment
              </h3>
              <div className="space-y-4">
                 {currentMarks.map((mark, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-[28px] hover:bg-slate-100 transition-colors group">
                       <div>
                          <p className="font-black text-slate-900">{mark.subject}</p>
                          <div className="flex space-x-6 mt-2">
                             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Internal: <span className="text-slate-600 font-black">{mark.internal}</span></span>
                             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Practical: <span className="text-slate-600 font-black">{mark.practical}</span></span>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-2xl font-black text-brand-600 tracking-tighter">{mark.total}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="lg:col-span-1 space-y-6 print:hidden">
           <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm p-8">
              <h3 className="text-sm font-black text-slate-900 mb-8 flex items-center">
                <CheckCircle2 size={18} className="mr-2 text-emerald-500" /> Passed Semesters
              </h3>
              <div className="space-y-4">
                 {semesters.map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-5 border border-slate-100 rounded-3xl group hover:border-slate-900 transition-all cursor-pointer">
                       <div>
                          <p className="text-xs font-black text-slate-900 uppercase tracking-widest">{s.sem}</p>
                          <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">{s.date}</p>
                       </div>
                       <div className="flex items-center space-x-4">
                          <div className="text-right">
                             <p className="text-sm font-black text-slate-900">{s.sgpa}</p>
                             <p className="text-[9px] font-black text-emerald-500 uppercase">{s.result}</p>
                          </div>
                          <ChevronRight size={16} className="text-slate-200 group-hover:text-slate-900" />
                       </div>
                    </div>
                 ))}
              </div>
              <button className="w-full mt-10 py-5 bg-slate-900 text-white rounded-3xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center">
                 <FileText size={16} className="mr-2" /> Consolidated Transcript
              </button>
           </div>

           <div className="p-8 bg-brand-50 rounded-[40px] border border-brand-100">
              <h4 className="text-[10px] font-black text-brand-600 uppercase tracking-[0.2em] mb-4">Support</h4>
              <p className="text-xs font-bold text-brand-900 leading-relaxed uppercase">For any discrepancy in published results, please contact the Office of Controller of Examinations within 7 business days.</p>
           </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300 print:static print:bg-white print:p-0">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col print:shadow-none print:max-h-none print:rounded-none">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10 print:hidden">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-sm uppercase tracking-tight">Document Preview</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Marksheet Verification Hub</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={handlePrint}
                  className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center"
                >
                  <Printer size={14} className="mr-2" /> Print Now
                </button>
                <button 
                  onClick={() => setPreviewData(null)}
                  className="p-2.5 bg-slate-100 text-slate-400 rounded-xl hover:bg-slate-200 hover:text-slate-900 transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-12 print:p-0 print:overflow-visible">
              <div className="max-w-4xl mx-auto bg-white border border-slate-200 p-12 rounded-2xl shadow-sm print:border-none print:shadow-none print:p-0">
                {/* Marksheet Header */}
                <div className="flex items-center justify-between mb-8 border-b-4 border-slate-900 pb-6">
                  <div className="flex items-center space-x-6">
                    <div className="w-24 h-24 bg-brand-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                      <FileText size={48} />
                    </div>
                    <div>
                      <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none mb-2">Usha Martin University</h1>
                      <p className="text-[10px] font-black text-brand-600 uppercase tracking-[0.4em]">Institute of Technology & Management</p>
                      <p className="text-[10px] font-bold text-slate-400 mt-1">www.umu.edu.in</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="text-sm font-black text-emerald-600 uppercase tracking-tight">Official Record</p>
                  </div>
                </div>

                {/* Student Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 mb-10 text-xs">
                  <div className="flex border-b border-slate-100 pb-2">
                    <span className="w-32 font-black text-slate-400 uppercase tracking-widest">Student's Name</span>
                    <span className="font-black text-slate-900 uppercase">: {previewData.studentName || user?.name}</span>
                  </div>
                  <div className="flex border-b border-slate-100 pb-2">
                    <span className="w-32 font-black text-slate-400 uppercase tracking-widest">Date of Birth</span>
                    <span className="font-black text-slate-900 uppercase">: {(user as any)?.dob || '24-05-1996'}</span>
                  </div>
                  <div className="flex border-b border-slate-100 pb-2">
                    <span className="w-32 font-black text-slate-400 uppercase tracking-widest">Father's Name</span>
                    <span className="font-black text-slate-900 uppercase">: {(user as any)?.fatherName || 'Sudhir Kumar Jaiswal'}</span>
                  </div>
                  <div className="flex border-b border-slate-100 pb-2">
                    <span className="w-32 font-black text-slate-400 uppercase tracking-widest">Mother's Name</span>
                    <span className="font-black text-slate-900 uppercase">: {(user as any)?.motherName || 'Suman Devi'}</span>
                  </div>
                  <div className="flex border-b border-slate-100 pb-2">
                    <span className="w-32 font-black text-slate-400 uppercase tracking-widest">Gender / Category</span>
                    <span className="font-black text-slate-900 uppercase">: {(user as any)?.gender || 'Male'} / {(user as any)?.category || 'General'}</span>
                  </div>
                  <div className="flex border-b border-slate-100 pb-2">
                    <span className="w-32 font-black text-slate-400 uppercase tracking-widest">Program</span>
                    <span className="font-black text-slate-900 uppercase">: {previewData.program}</span>
                  </div>
                  <div className="flex border-b border-slate-100 pb-2">
                    <span className="w-32 font-black text-slate-400 uppercase tracking-widest">Batch / Year</span>
                    <span className="font-black text-slate-900 uppercase">: {(user as any)?.batch || '2023-27'} / Semester {previewData.semester}</span>
                  </div>
                  <div className="flex border-b border-slate-100 pb-2">
                    <span className="w-32 font-black text-slate-400 uppercase tracking-widest">Enrollment No</span>
                    <span className="font-black text-slate-900 uppercase">: {previewData.enrollmentNo || (user as any)?.enrollmentNo}</span>
                  </div>
                </div>

                {/* Main Subjects Table */}
                <div className="mb-8 overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-brand-600 text-white">
                        <th className="py-3 px-4 text-left text-[10px] font-black uppercase tracking-widest border-r border-white/20">Year/Sem</th>
                        <th className="py-3 px-4 text-left text-[10px] font-black uppercase tracking-widest border-r border-white/20">Subject</th>
                        <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest border-r border-white/20">Max Marks</th>
                        <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest border-r border-white/20">Min Marks</th>
                        <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest">Marks Obtained</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {previewData.subjects.map((s: any, i: number) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-4 text-[11px] font-black text-slate-900 border-r border-slate-200 text-center">{previewData.semester}</td>
                          <td className="py-3 px-4 text-[11px] font-bold text-slate-700 uppercase border-r border-slate-200">{s.name}</td>
                          <td className="py-3 px-4 text-center text-[11px] font-bold text-slate-500 border-r border-slate-200">100</td>
                          <td className="py-3 px-4 text-center text-[11px] font-bold text-slate-500 border-r border-slate-200">40</td>
                          <td className="py-3 px-4 text-center text-[11px] font-black text-brand-600">{s.marks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Summary Tables Grid */}
                <div className="grid grid-cols-1 gap-8 mb-8">
                  <div className="overflow-hidden rounded-xl border border-slate-200">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-slate-900 text-white">
                          <th className="py-3 px-4 text-left text-[10px] font-black uppercase tracking-widest border-r border-white/20">Year/Sem</th>
                          <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest border-r border-white/20">Total Obtained Marks</th>
                          <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest border-r border-white/20">Max Total Marks</th>
                          <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest">Result</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        <tr>
                          <td className="py-3 px-4 text-[11px] font-black text-slate-900 border-r border-slate-200 text-center">{previewData.semester}</td>
                          <td className="py-3 px-4 text-center text-[11px] font-black text-slate-900 border-r border-slate-200">
                            {previewData.subjects.reduce((acc: number, s: any) => acc + s.marks, 0)}
                          </td>
                          <td className="py-3 px-4 text-center text-[11px] font-black text-slate-900 border-r border-slate-200">
                            {previewData.subjects.length * 100}
                          </td>
                          <td className="py-3 px-4 text-center text-[11px] font-black text-emerald-600">PASSED</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-slate-200">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-900">
                          <th className="py-3 px-4 text-left text-[10px] font-black uppercase tracking-widest border-r border-slate-200">Final Result</th>
                          <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest border-r border-slate-200">Marks Obtained</th>
                          <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest border-r border-slate-200">Max Marks</th>
                          <th className="py-3 px-4 text-center text-[10px] font-black uppercase tracking-widest">Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        <tr>
                          <td className="py-3 px-4 text-[11px] font-black text-slate-900 border-r border-slate-200 uppercase">Course Ongoing</td>
                          <td className="py-3 px-4 text-center text-[11px] font-black text-slate-900 border-r border-slate-200">
                            {previewData.subjects.reduce((acc: number, s: any) => acc + s.marks, 0)}
                          </td>
                          <td className="py-3 px-4 text-center text-[11px] font-black text-slate-900 border-r border-slate-200">
                            {previewData.subjects.length * 100}
                          </td>
                          <td className="py-3 px-4 text-center text-[11px] font-black text-brand-600">A+</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="mb-10">
                  <p className="text-[8px] font-bold text-red-600 uppercase mb-1">Disclaimer (Not Official Copy):</p>
                  <p className="text-[8px] text-slate-500 leading-relaxed font-medium">
                    Neither webmaster nor Result Hosting is responsible for any inadvertent error that may crept in the results being published on NET. 
                    The results published on net are immediate information for Students. This cannot be treated as original mark sheet. 
                    Original mark sheets will be issued by the Controller Of Examination office separately.
                  </p>
                </div>

                {/* Footer */}
                <div className="pt-8 border-t border-slate-100 flex flex-col items-center">
                  <p className="text-[10px] font-black text-brand-600 mb-2 tracking-widest">www.umu.edu.in</p>
                  <div className="flex items-center space-x-4 text-[8px] font-black text-slate-400 uppercase tracking-widest">
                    <span>Powered By UMU Digital Hub</span>
                    <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                    <span>Whatsapp Support: +91 8808498469</span>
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

export default Results;