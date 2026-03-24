import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  User, 
  GraduationCap, 
  Activity, 
  CreditCard, 
  Calendar, 
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Phone,
  MapPin,
  TrendingUp,
  Award,
  BookOpen,
  Fingerprint
} from 'lucide-react';
import { DataService } from '../../services/dataService';
import { Button } from '../../components/Button';

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<any>(null);
  const [attendanceStats, setAttendanceStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStudentData = async () => {
      setIsLoading(true);
      const allUsers = DataService.getAllUsers();
      const found = allUsers.find((u: any) => u.id === id);
      
      if (found) {
        setStudent(found);
        const stats = await DataService.getStudentAttendance(found.id);
        setAttendanceStats(stats);
      }
      setIsLoading(false);
    };

    fetchStudentData();
  }, [id]);

  if (isLoading) {
    return (
      <div className="p-20 text-center animate-pulse">
        <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">Decrypting Student Dossier...</p>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="p-20 text-center">
        <h2 className="text-2xl font-black text-slate-900">Record Not Found</h2>
        <Button onClick={() => navigate('/admin/students/directory')} className="mt-6">Return to Directory</Button>
      </div>
    );
  }

  // Calculate Overall Attendance
  const subjects = Object.keys(attendanceStats || {});
  const overallPercentage = subjects.length > 0 
    ? Math.round((subjects.reduce((acc, sub) => acc + (attendanceStats[sub].present / attendanceStats[sub].total), 0) / subjects.length) * 100)
    : student.attendance || 0; // Fallback to basic record if no logs

  return (
    <div className="p-8 animate-fade-in max-w-6xl mx-auto space-y-10">
      {/* Header & Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
           <button 
            onClick={() => navigate('/admin/students/directory')}
            className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-brand-600 transition-all shadow-sm"
           >
              <ArrowLeft size={20} />
           </button>
           <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">{student.name}</h1>
              <p className="text-slate-500 font-medium uppercase text-[10px] tracking-[0.2em] mt-1">Profile Intelligence • Institutional ID: {student.studentId || 'PENDING'}</p>
           </div>
        </div>
        <div className="flex space-x-3">
           <Button variant="outline" className="px-8 rounded-2xl">Reset Security</Button>
           <Button className="bg-slate-900 px-8 rounded-2xl">Generate Transcript</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Personal Dossier */}
        <div className="space-y-8">
           <div className="bg-white rounded-[48px] border border-slate-200 shadow-premium p-10 text-center relative overflow-hidden group">
              <div className="relative inline-block mb-8">
                 <img 
                   src={student.avatar} 
                   className="w-40 h-40 rounded-[48px] object-cover border-8 border-slate-50 shadow-2xl transition-transform group-hover:scale-105 duration-500" 
                   alt={student.name} 
                 />
                 <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-xl shadow-lg border-4 border-white">
                    <CheckCircle2 size={20} />
                 </div>
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2">{student.name}</h3>
              <p className="text-brand-600 font-black text-[10px] uppercase tracking-[0.3em] mb-8">{student.program}</p>
              
              <div className="grid grid-cols-2 gap-4 py-8 border-y border-slate-50">
                 <div className="text-left">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Enrollment</p>
                    <p className="text-xs font-bold text-slate-900">{student.enrollmentNo}</p>
                 </div>
                 <div className="text-right">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Semester</p>
                    <p className="text-xs font-bold text-slate-900">{student.semester}</p>
                 </div>
              </div>

              <div className="pt-8 space-y-4">
                 <div className="flex items-center space-x-3 text-slate-500">
                    <Fingerprint size={16} className="text-indigo-400" />
                    <span className="text-xs font-black text-slate-900 uppercase tracking-widest">{student.studentId || 'UNASSIGNED'}</span>
                 </div>
                 <div className="flex items-center space-x-3 text-slate-500">
                    <Mail size={16} className="text-brand-400" />
                    <span className="text-xs font-bold">{student.email}</span>
                 </div>
                 <div className="flex items-center space-x-3 text-slate-500">
                    <MapPin size={16} className="text-indigo-400" />
                    <span className="text-xs font-bold">Ranchi, Jharkhand</span>
                 </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[60px] rounded-full -mr-16 -mt-16"></div>
           </div>

           <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden">
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">Financial Summary</h4>
              <div className="flex items-end justify-between mb-8">
                 <div>
                    <p className="text-[9px] font-black text-brand-400 uppercase tracking-widest mb-1">Pending Fees</p>
                    <p className="text-4xl font-black tracking-tighter">₹{student.feesDue?.toLocaleString() || '0'}</p>
                 </div>
                 <div className={`px-4 py-2 rounded-2xl text-[9px] font-black uppercase ${student.feesDue > 0 ? 'bg-red-500/20 text-red-400 border border-red-500/20' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    {student.feesDue > 0 ? 'DEFAULTER' : 'CLEARED'}
                 </div>
              </div>
              <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-slate-900 transition-all">View Full Ledger</button>
              <CreditCard className="absolute bottom-[-10px] left-[-10px] text-white/5" size={100} />
           </div>
        </div>

        {/* Right Column: Summaries & Deep Links */}
        <div className="lg:col-span-2 space-y-8">
           {/* ATTENDANCE SUMMARY SECTION */}
           <div className="bg-white rounded-[48px] border border-slate-200 shadow-premium p-10">
              <div className="flex items-center justify-between mb-10">
                 <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center shadow-inner">
                       <Activity size={28} />
                    </div>
                    <div>
                       <h4 className="text-xl font-black text-slate-900 tracking-tight">Attendance Intelligence</h4>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Global Presence Analysis</p>
                    </div>
                 </div>
                 <button 
                  onClick={() => navigate('/admin/students/attendance')}
                  className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center shadow-xl"
                 >
                    View Detailed Logs <ArrowUpRight size={16} className="ml-2" />
                 </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                 <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                       <circle
                          cx="96" cy="96" r="88"
                          fill="transparent"
                          stroke="#f1f5f9"
                          strokeWidth="16"
                       />
                       <circle
                          cx="96" cy="96" r="88"
                          fill="transparent"
                          stroke={overallPercentage < 75 ? "#f43f5e" : "#6366f1"}
                          strokeWidth="16"
                          strokeDasharray={88 * 2 * Math.PI}
                          strokeDashoffset={88 * 2 * Math.PI * (1 - overallPercentage / 100)}
                          strokeLinecap="round"
                          className="transition-all duration-1000"
                       />
                    </svg>
                    <div className="absolute text-center">
                       <p className="text-4xl font-black text-slate-900">{overallPercentage}%</p>
                       <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Agg. Presence</p>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Status Verification</p>
                       {overallPercentage < 75 ? (
                          <div className="p-5 bg-red-50 border border-red-100 rounded-3xl flex items-start space-x-4">
                             <AlertTriangle size={20} className="text-red-600 mt-1" />
                             <div>
                                <p className="text-xs font-black text-red-900 uppercase">Shortage Warning</p>
                                <p className="text-[10px] font-medium text-red-600 leading-relaxed uppercase mt-1">Student is currently ineligible for end-term university examinations due to low attendance.</p>
                             </div>
                          </div>
                       ) : (
                          <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-start space-x-4">
                             <CheckCircle2 size={20} className="text-emerald-600 mt-1" />
                             <div>
                                <p className="text-xs font-black text-emerald-900 uppercase">Status: Eligible</p>
                                <p className="text-[10px] font-medium text-emerald-600 leading-relaxed uppercase mt-1">Presence is above the mandatory institutional threshold of 75%.</p>
                             </div>
                          </div>
                       )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 bg-slate-50 rounded-2xl">
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Classes</p>
                          <p className="text-lg font-black text-slate-900">240</p>
                       </div>
                       <div className="p-4 bg-slate-50 rounded-2xl">
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Marked Present</p>
                          <p className="text-lg font-black text-slate-900">{Math.round(240 * (overallPercentage / 100))}</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Academic performance card */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-8 relative overflow-hidden group">
                 <div className="flex items-center justify-between mb-8">
                    <div className="p-3 bg-brand-50 text-brand-600 rounded-2xl"><Award size={24} /></div>
                    <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Academic Merit</p>
                 </div>
                 <div className="space-y-2">
                    <p className="text-4xl font-black text-slate-900">{student.cgpa || '8.2'}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cumulative GPA (CGPA)</p>
                 </div>
                 <div className="mt-8 flex items-center text-emerald-50 font-bold text-[10px] uppercase tracking-widest">
                    <TrendingUp size={14} className="mr-1.5" /> 4% Increase from last semester
                 </div>
                 <TrendingUp className="absolute top-[-20px] right-[-20px] text-brand-500/5 group-hover:scale-110 transition-transform" size={160} />
              </div>

              <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-8 relative overflow-hidden group">
                 <div className="flex items-center justify-between mb-8">
                    <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl"><BookOpen size={24} /></div>
                    <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Credit Progress</p>
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between items-end">
                       <p className="text-3xl font-black text-slate-900">92 <span className="text-sm text-slate-300 font-bold">/ 160</span></p>
                       <p className="text-[10px] font-black text-orange-600 uppercase">57% Done</p>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-orange-500 rounded-full" style={{ width: '57%' }}></div>
                    </div>
                 </div>
                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-6">Next Milestone: Industrial Internship</p>
              </div>
           </div>

           {/* Quick Actions Matrix */}
           <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Edit Profile', icon: User, color: 'text-brand-600 bg-brand-50' },
                { label: 'View Exams', icon: Calendar, color: 'text-indigo-600 bg-indigo-50' },
                { label: 'Results Master', icon: Award, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'System Logs', icon: GraduationCap, color: 'text-orange-600 bg-orange-50' }
              ].map((act, i) => (
                <button key={i} className="flex flex-col items-center justify-center p-6 rounded-3xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group">
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${act.color}`}>
                      <act.icon size={22} />
                   </div>
                   <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-center">{act.label}</span>
                </button>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;