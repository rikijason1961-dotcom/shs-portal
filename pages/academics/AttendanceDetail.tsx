import React, { useState, useEffect } from 'react';
import { User, CheckCircle2, XCircle, AlertCircle, Calendar, Info, Clock, Lock, ShieldAlert, ArrowRight, Printer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DataService, AVAILABLE_SUBJECTS } from '../../services/dataService';
import { useAuth } from '../../context/AuthContext';
import { RegistrationStatus, SemesterRegistration } from '../../types';

const AttendanceDetail: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [attendanceData, setAttendanceData] = useState<any>({});
  const [registration, setRegistration] = useState<SemesterRegistration | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (user) {
        setIsLoading(true);
        const [stats, reg] = await Promise.all([
          DataService.getStudentAttendance(user.id),
          DataService.getStudentRegistration(user.id)
        ]);
        setAttendanceData(stats);
        setRegistration(reg);
        setIsLoading(false);
      }
    };
    loadData();
    window.addEventListener('umu_data_update', loadData);
    window.addEventListener('umu_reg_update', loadData);
    return () => {
      window.removeEventListener('umu_data_update', loadData);
      window.removeEventListener('umu_reg_update', loadData);
    };
  }, [user]);

  if (isLoading) return <div className="p-20 text-center animate-pulse text-slate-400 font-black uppercase tracking-widest text-xs">Syncing logs...</div>;

  // LOCK SCREEN IF NOT APPROVED
  if (!registration || registration.status !== RegistrationStatus.APPROVED) {
    return (
      <div className="p-8 min-h-[80vh] flex items-center justify-center animate-fade-in">
        <div className="max-w-xl w-full bg-white rounded-[48px] shadow-premium border border-slate-100 p-12 text-center relative overflow-hidden">
           <div className="w-24 h-24 bg-red-50 text-red-500 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-lg animate-bounce">
              <Lock size={44} />
           </div>
           <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase mb-4 leading-none">Attendance <br/> Restricted</h2>
           <p className="text-slate-500 font-medium mb-10 leading-relaxed uppercase text-xs tracking-widest">
             Online attendance tracking is currently disabled for your profile. This is because your semester subject registration has not yet been approved by the Administrative Office.
           </p>
           
           <div className="bg-slate-50 p-6 rounded-3xl mb-10 border border-slate-100 text-left flex items-start space-x-4">
              <ShieldAlert size={24} className="text-orange-500 shrink-0" />
              <div>
                 <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-1">Requirement:</p>
                 <p className="text-[9px] font-bold text-slate-400 uppercase leading-relaxed">
                   {!registration ? 'Please complete your subject registration from the Academic Hub.' : 'Your registration is currently PENDING review. Please wait for the system to activate.'}
                 </p>
              </div>
           </div>

           <button 
            onClick={() => navigate('/student/academics/registration')}
            className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center"
           >
             Go to Registration Portal <ArrowRight size={14} className="ml-2" />
           </button>
           
           <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/5 blur-[80px] rounded-full -mr-20 -mt-20"></div>
        </div>
      </div>
    );
  }

  // Derive subjects from the approved registration
  const displaySubjects = registration.selectedSubjects.map(code => {
    const courses = DataService.getSubjects();
    const meta = courses.find(s => s.code === code);
    const subjectName = meta?.name || code;
    const realStats = attendanceData[subjectName] || { present: 0, total: 0 };
    
    return {
      name: subjectName,
      code: code,
      total: realStats.total,
      present: realStats.present
    };
  });

  const totalPresent = displaySubjects.reduce((acc, s) => acc + s.present, 0);
  const totalClasses = displaySubjects.reduce((acc, s) => acc + s.total, 0);
  const aggregate = totalClasses > 0 ? Math.round((totalPresent / totalClasses) * 100) : 0;

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
            <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Attendance Intelligence</h1>
                <p className="text-slate-500 font-medium">Session: ODD 2024-25 | Real-time Synchronized</p>
            </div>
            <div className="flex space-x-3">
                <button 
                    onClick={() => window.print()}
                    className="px-5 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 shadow-xl transition-all flex items-center gap-2"
                >
                    <Printer size={14} /> Preview & Print Log
                </button>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm relative overflow-hidden group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Aggregate Score</p>
                <h2 className="text-4xl font-black text-brand-600">{aggregate}%</h2>
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 blur-[40px] rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform"></div>
            </div>
            <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm relative overflow-hidden group">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Selected Subjects</p>
                <h2 className="text-4xl font-black text-slate-900">{displaySubjects.length}</h2>
                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-500/5 blur-[40px] rounded-full -mr-12 -mt-12"></div>
            </div>
            <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Status</p>
                <h2 className="text-4xl font-black text-emerald-500">GOOD</h2>
                <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest">Eligibility: SAFE</p>
            </div>
            <div className="bg-slate-900 p-6 rounded-[32px] shadow-2xl text-white relative overflow-hidden group">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Identity Sync</p>
                <h2 className="text-xl font-black">Verified</h2>
                <p className="text-[10px] font-bold text-brand-400 mt-2 uppercase tracking-widest">Approved Session</p>
                <Clock className="absolute bottom-4 right-4 text-slate-800" size={40} />
            </div>
        </div>

        <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
            <table className="w-full">
                <thead>
                    <tr className="bg-slate-50/50">
                        <th className="p-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Registered Subject</th>
                        <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Marked</th>
                        <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Percentage</th>
                        <th className="p-8"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {displaySubjects.map((sub, i) => {
                        const pct = sub.total > 0 ? Math.round((sub.present / sub.total) * 100) : null;
                        return (
                            <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="p-8">
                                    <p className="font-black text-slate-900 text-sm">{sub.name}</p>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase mt-1 tracking-widest">{sub.code} • Institutional Core</p>
                                </td>
                                <td className="p-8 text-center font-black text-slate-500">{sub.present} <span className="text-slate-300 font-bold">/ {sub.total}</span></td>
                                <td className="p-8">
                                    <div className="flex flex-col items-center">
                                        <span className={`font-black text-lg ${pct === null ? 'text-slate-300' : pct < 75 ? 'text-red-600' : 'text-emerald-600'}`}>
                                            {pct !== null ? `${pct}%` : '-'}
                                        </span>
                                        <div className="w-24 h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
                                            <div className={`h-full transition-all duration-1000 ${pct === null ? 'bg-slate-200' : pct < 75 ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${pct || 0}%` }}></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-8 text-center">
                                    {pct === null ? (
                                        <span className="px-3 py-1 bg-slate-50 text-slate-400 rounded-lg text-[8px] font-black uppercase">No Classes</span>
                                    ) : pct < 75 ? (
                                        <span className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[8px] font-black uppercase">Shortage</span>
                                    ) : <CheckCircle2 className="text-emerald-500 mx-auto" size={20} />}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default AttendanceDetail;