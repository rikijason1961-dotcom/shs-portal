
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { UserRole, Notice, RegistrationStatus } from '../types';
import { DataService, AVAILABLE_SUBJECTS } from '../services/dataService';
import { AuthService } from '../services/authService';
import { 
  Bell, Search, ChevronDown, Calendar, FileText, 
  CreditCard, BookOpen, Layers, Briefcase, Settings, 
  Megaphone, CheckCircle, ExternalLink, User,
  LayoutDashboard, Users, Clock, MessageSquare, Video,
  TrendingUp, Award, ClipboardList, Edit3, GraduationCap,
  ShieldCheck, Activity, DollarSign, Database, Book, Terminal,
  MapPin, Download, AlertTriangle, ArrowRight, Play, Printer, RefreshCw
} from 'lucide-react';

const WaveGraphic = ({ color }: { color: string }) => (
  <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
    <svg className="relative block w-full h-12" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill={color} opacity="0.1"></path>
    </svg>
  </div>
);

const MetricCard: React.FC<{ children: React.ReactNode, waveColor: string, className?: string, onClick?: () => void }> = ({ children, waveColor, className = "", onClick }) => (
  <div onClick={onClick} className={`relative bg-white rounded-xl shadow-sm border border-slate-200 p-5 overflow-hidden group hover:shadow-md transition-all cursor-pointer ${className}`}>
    {children}
    <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${waveColor}`}></div>
    <WaveGraphic color={waveColor.includes('brand') ? '#4f62ef' : waveColor.includes('indigo') ? '#6366f1' : waveColor.includes('slate') ? '#0f172a' : '#22c55e'} />
  </div>
);

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [activeMenu, setActiveMenu] = useState<string>('Dashboard');
  const [stats, setStats] = useState({ studentCount: 0, facultyCount: 0, courseCount: 0, revenue: 0 });
  const [regCount, setRegCount] = useState(0);
  const [regStatus, setRegStatus] = useState<RegistrationStatus>(RegistrationStatus.NOT_STARTED);
  const [attendancePercentage, setAttendancePercentage] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [assets, setAssets] = useState(DataService.getSystemAssets());
  const [dbMissing, setDbMissing] = useState(DataService.isDatabaseMissing());
  
  const [selectedDay, setSelectedDay] = useState('Monday');

  const isAdmin = user?.role === UserRole.ADMIN || user?.role === UserRole.SUPER_ADMIN;
  const isFaculty = user?.role === UserRole.FACULTY;

  const handleTabClick = (name: string) => {
    if (name === 'Notice Board') navigate('/student/notice-board');
    else if (name === 'My Classes') navigate('/faculty/academics/classes');
    else if (name === 'Assessments') navigate('/faculty/academics/assignments');
    else if (name === 'Resources') navigate('/faculty/academics/materials');
    else if (name === 'Messages') navigate('/faculty/messages');
    else if (name === 'Students' && isAdmin) navigate('/admin/students/directory');
    else if (name === 'Financials' && isAdmin) navigate('/admin/finance/fees');
    else if (name === 'Academics') navigate(isFaculty ? '/faculty/academics/classes' : '/student/academics/curriculum');
    else setActiveMenu(name);
  };

  const fetchData = async () => {
    if (user) {
      const fetchedNotices = await DataService.getNotices(user.role);
      setNotices(fetchedNotices);
      
      const allUsers = AuthService.getUsers();
      const courses = DataService.getSubjects();
      
      setStats({
        studentCount: allUsers.filter(u => u.role === UserRole.STUDENT).length,
        facultyCount: allUsers.filter(u => u.role === UserRole.FACULTY).length,
        courseCount: courses.length,
        revenue: 0 // Will remain 0 until payment logic is implemented by admin
      });

      if (user.role === UserRole.STUDENT) {
          const reg = await DataService.getStudentRegistration(user.id);
          const attStats = await DataService.getStudentAttendance(user.id);
          
          if (reg) {
              setRegCount(reg.selectedSubjects.length);
              setRegStatus(reg.status);
              
              if (reg.status === RegistrationStatus.APPROVED) {
                  const registeredSubjectNames = reg.selectedSubjects.map(code => {
                      const meta = courses.find(s => s.code === code);
                      return meta?.name || code;
                  });

                  let totalPresent = 0;
                  let totalClasses = 0;
                  
                  registeredSubjectNames.forEach(name => {
                      if (attStats[name]) {
                          totalPresent += attStats[name].present;
                          totalClasses += attStats[name].total;
                      }
                  });
                  
                  setAttendancePercentage(totalClasses > 0 ? Math.round((totalPresent / totalClasses) * 100) : 0);
              } else {
                  setAttendancePercentage(0);
              }
          } else {
              setAttendancePercentage((user as any).attendance || 0);
          }
      }
    }
    setAssets(DataService.getSystemAssets());
  };

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    fetchData().finally(() => {
      setTimeout(() => setIsRefreshing(false), 800);
    });
  };

  useEffect(() => {
    fetchData();
    const updateEvents = ['umu_reg_update', 'umu_data_update', 'umu_assets_update', 'storage_update', 'umu_firebase_error'];
    const handleUpdate = () => {
      fetchData();
      setDbMissing(DataService.isDatabaseMissing());
    };
    updateEvents.forEach(e => window.addEventListener(e, handleUpdate));
    return () => updateEvents.forEach(e => window.removeEventListener(e, handleUpdate));
  }, [user]);

  const navCategories = isAdmin 
    ? [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Students', icon: Users },
        { name: 'Academics', icon: BookOpen },
        { name: 'Financials', icon: DollarSign },
        { name: 'Governance', icon: ShieldCheck },
      ]
    : isFaculty 
    ? [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'My Classes', icon: BookOpen },
        { name: 'Assessments', icon: ClipboardList },
        { name: 'Resources', icon: BookOpen },
        { name: 'Messages', icon: MessageSquare },
      ]
    : [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Academics', icon: BookOpen },
        { name: 'Examinations', icon: Layers },
        { name: 'Accounts', icon: CreditCard },
        { name: 'Notice Board', icon: Megaphone },
      ];

  const abbreviation = assets.universityAbbreviation || "UMU";

  return (
    <div className="flex flex-col space-y-4 animate-fade-in p-4 bg-[#f8fafc] min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between bg-white px-4 py-2 border border-slate-200 rounded-lg shadow-sm mb-2">
        <div className="flex items-center space-x-2 text-xs font-bold">
          <span className="text-slate-800 font-black">{abbreviation} ERP</span>
          <span className="text-slate-400">/</span>
          <span className="capitalize text-slate-500">{user?.role.toLowerCase().replace('_', ' ')} Portal</span>
          <span className="text-slate-400">/</span>
          <span className={isAdmin ? 'text-slate-900' : isFaculty ? 'text-indigo-600' : 'text-brand-600'}>{activeMenu}</span>
        </div>
        <div className="flex items-center space-x-4">
           {isAdmin && dbMissing && (
             <div className="hidden md:flex items-center px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[9px] font-black uppercase border border-red-100 animate-pulse">
                <AlertTriangle size={12} className="mr-2" /> Cloud Sync Suspended
             </div>
           )}
           <button 
             onClick={handleManualRefresh}
             className={`p-2 bg-slate-50 rounded-full hover:bg-slate-100 transition-all text-slate-400 hover:text-brand-600 ${isRefreshing ? 'animate-spin' : ''}`}
             title="Manual Sync"
           >
              <RefreshCw size={16} />
           </button>
           <button className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
              <Search size={18} className="text-slate-600" />
           </button>
           <div className="flex items-center space-x-3 pl-4 border-l border-slate-200 cursor-pointer" onClick={() => navigate(isAdmin ? '/admin/profile' : isFaculty ? '/faculty/profile' : '/student/profile')}>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900 leading-none">{user?.name}</p>
                <p className={`text-[9px] font-black ${isAdmin ? 'text-slate-900' : isFaculty ? 'text-indigo-500' : 'text-brand-500'} uppercase tracking-widest mt-0.5`}>{user?.role}</p>
              </div>
              <img src={user?.avatar} className="h-9 w-9 rounded-lg border border-slate-200" alt="Avatar" />
           </div>
        </div>
      </div>

      {/* Database Missing Warning Banner */}
      {isAdmin && dbMissing && (
        <div className="bg-red-600 text-white px-6 py-4 rounded-xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 animate-shake">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
              <Database size={24} className="text-white" />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-tight">Cloud Database Fault Detected</h4>
              <p className="text-[10px] font-bold text-white/80 uppercase tracking-widest leading-relaxed">
                The Firestore database (default) does not exist for project shs-portal-6c746. Ensure you create it in 'NATIVE MODE'.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <a 
              href="https://console.cloud.google.com/datastore/setup?project=shs-portal-6c746" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-white text-red-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center shadow-lg"
            >
              Create Database <ExternalLink size={12} className="ml-2" />
            </a>
            <button 
              onClick={() => navigate('/admin/governance/settings')}
              className="px-6 py-2.5 bg-red-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-800 transition-all shadow-lg"
            >
              System Settings
            </button>
          </div>
        </div>
      )}

      {/* Announcements Marquee - Dynamic Only */}
      {notices.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-3 overflow-hidden shadow-sm flex items-center space-x-4">
          <div className="flex-shrink-0 flex items-center text-red-600 font-bold text-sm">
            <Megaphone size={18} className="mr-2 animate-bounce" />
            <span className="whitespace-nowrap uppercase tracking-widest text-[10px]">Recent Notices:</span>
          </div>
          <div className="flex-1 overflow-hidden relative h-6">
            <div className="absolute whitespace-nowrap animate-[marquee_25s_linear_infinite] flex space-x-12 items-center">
                {notices.slice(0, 3).map((n, i) => (
                  <span 
                    key={i} 
                    onClick={() => setSelectedNotice(n)}
                    className="text-sm font-bold text-slate-700 uppercase tracking-tight cursor-pointer hover:text-brand-600 transition-colors"
                  >
                    {n.title}
                  </span>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl p-1.5 shadow-sm flex items-center overflow-x-auto no-scrollbar space-x-1">
          {navCategories.map((cat) => (
            <button 
              key={cat.name} 
              onClick={() => handleTabClick(cat.name)}
              className={`flex items-center px-5 py-2.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${activeMenu === cat.name ? (isAdmin ? 'bg-slate-900 text-white shadow-xl' : isFaculty ? 'bg-indigo-600 text-white shadow-glow' : 'bg-brand-600 text-white shadow-glow') : 'text-slate-500 hover:text-brand-600'}`}
            >
              <cat.icon size={14} className="mr-2" />
              {cat.name}
            </button>
          ))}
      </div>

      {activeMenu === 'Dashboard' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {isAdmin ? (
                <>
                    <MetricCard waveColor="from-slate-800 to-slate-950" onClick={() => navigate('/admin/students/directory')}>
                        <div className="flex items-start justify-between">
                            <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Total Enrollment</p><h4 className="text-3xl font-black text-slate-900">{stats.studentCount}</h4></div>
                            <div className="p-3 bg-slate-50 rounded-xl text-slate-900 border border-slate-100"><Users size={24} /></div>
                        </div>
                    </MetricCard>
                    <MetricCard waveColor="from-indigo-400 to-blue-600" onClick={() => navigate('/admin/faculty/directory')}>
                        <div className="flex items-start justify-between">
                            <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Faculty strength</p><h4 className="text-3xl font-black text-slate-900">{stats.facultyCount}</h4></div>
                            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 border border-indigo-100"><Briefcase size={24} /></div>
                        </div>
                    </MetricCard>
                    <MetricCard waveColor="from-emerald-400 to-teal-500" onClick={() => navigate('/admin/finance/fees')}>
                        <div className="flex items-start justify-between">
                            <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Fee Collection</p><h4 className="text-3xl font-black text-slate-900">₹{stats.revenue.toLocaleString()}</h4></div>
                            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 border border-emerald-100"><DollarSign size={24} /></div>
                        </div>
                    </MetricCard>
                    <MetricCard waveColor="from-orange-400 to-red-500" onClick={() => navigate('/admin/academics/courses')}>
                        <div className="flex items-start justify-between">
                            <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Active Courses</p><h4 className="text-3xl font-black text-slate-900">{stats.courseCount}</h4></div>
                            <div className="p-3 bg-orange-50 rounded-xl text-orange-500 border border-orange-100"><Database size={24} /></div>
                        </div>
                    </MetricCard>
                </>
            ) : isFaculty ? (
                <>
                    <MetricCard waveColor="from-indigo-500 to-purple-600" onClick={() => navigate('/faculty/academics/classes')}><div className="flex justify-between"><div><p className="text-[10px] font-bold text-indigo-400 uppercase">Teaching Load</p><h4 className="text-xl font-black text-slate-900">0 hrs/Wk</h4></div><div className="p-3 bg-indigo-50 rounded-xl text-indigo-600"><BookOpen size={24} /></div></div></MetricCard>
                    <MetricCard waveColor="from-emerald-400 to-teal-600" onClick={() => navigate('/faculty/academics/attendance')}><div className="flex justify-between"><div><p className="text-[11px] font-bold text-emerald-600 uppercase">Class Attendance</p><h4 className="text-3xl font-black text-slate-900">Live Marking</h4></div><div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><TrendingUp size={24} /></div></div></MetricCard>
                    <MetricCard waveColor="from-orange-400 to-red-500" onClick={() => navigate('/faculty/academics/assignments')}><div className="flex justify-between"><div><p className="text-[11px] font-bold text-orange-600 uppercase">Assignments</p><h4 className="text-3xl font-black text-slate-900">Dispatch Task</h4></div><div className="p-3 bg-orange-50 rounded-xl text-orange-500"><Edit3 size={24} /></div></div></MetricCard>
                    <MetricCard waveColor="from-blue-400 to-indigo-600" onClick={() => navigate('/faculty/academics/timetable')}><div className="flex justify-between"><div><h4 className="text-sm font-black text-indigo-900 uppercase">Academic Schedule</h4><p className="text-[10px] text-slate-500">Full Timetable</p></div><div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 ml-2"><Calendar size={24} /></div></div></MetricCard>
                </>
            ) : (
                <>
                    <MetricCard waveColor="from-brand-500 to-indigo-600" onClick={() => navigate('/student/academics/curriculum')}>
                        <div className="flex items-start justify-between">
                            <div><p className="text-[10px] font-black text-brand-400 uppercase mb-1">Enrolled Subjects</p><h4 className="text-3xl font-black text-slate-900">{regStatus === RegistrationStatus.APPROVED ? regCount.toString().padStart(2, '0') : '00'}</h4><p className={`text-[10px] font-bold mt-2 uppercase ${regStatus === RegistrationStatus.APPROVED ? 'text-emerald-500' : 'text-orange-500'}`}>Status: {regStatus}</p></div>
                            <div className="p-3 bg-brand-50 rounded-xl text-brand-600"><Book size={24} /></div>
                        </div>
                    </MetricCard>
                    <MetricCard waveColor="from-sky-400 to-blue-600" onClick={() => navigate('/student/academics/attendance')}>
                        <div className="flex items-start justify-between">
                            <div><p className="text-[10px] font-black text-sky-400 uppercase mb-1">Avg. Attendance</p><h4 className="text-3xl font-black text-slate-900">{regStatus === RegistrationStatus.APPROVED ? `${attendancePercentage}%` : 'Locked'}</h4><p className="text-[10px] font-bold text-slate-400 mt-2">Portal Status: {regStatus === RegistrationStatus.APPROVED ? 'Active' : 'Awaiting Approval'}</p></div>
                            <div className="p-3 bg-sky-50 rounded-xl text-sky-600"><Users size={24} /></div>
                        </div>
                    </MetricCard>
                    <MetricCard waveColor="from-orange-400 to-red-500" onClick={() => navigate('/student/academics/assignments')}>
                        <div className="flex items-start justify-between">
                            <div><p className="text-[10px] font-black text-orange-400 uppercase mb-1">Assignments</p><h4 className="text-3xl font-black text-slate-900">Task Hub</h4><p className="text-[10px] font-bold text-red-500 mt-2">Check Deadlines</p></div>
                            <div className="p-3 bg-orange-50 rounded-xl text-orange-500"><Terminal size={24} /></div>
                        </div>
                    </MetricCard>
                    <MetricCard waveColor="from-emerald-400 to-teal-600" onClick={() => navigate('/student/exams/schedule')}>
                        <div className="flex items-start justify-between">
                            <div><p className="text-[10px] font-black text-emerald-400 uppercase mb-1">Exam Readiness</p><h4 className="text-xl font-black text-slate-900 leading-tight">Exam Hub</h4><p className="text-[10px] font-bold text-slate-400 mt-2">View Datesheet</p></div>
                            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><Calendar size={24} /></div>
                        </div>
                    </MetricCard>
                </>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-base font-black text-slate-900 tracking-tight uppercase">University Broadcasts</h3>
                    <button onClick={() => navigate(isAdmin ? '/admin/governance/notices' : '/student/notice-board')} className="text-[10px] font-black text-brand-600 uppercase tracking-widest hover:underline">Manage All</button>
                </div>
                <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                    {notices.map((notice, i) => (
                        <div 
                          key={i} 
                          onClick={() => setSelectedNotice(notice)}
                          className="flex items-start space-x-4 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group"
                        >
                            <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-black text-[10px] text-slate-400 group-hover:bg-brand-600 group-hover:text-white transition-colors">{notice.title.substring(0, 3).toUpperCase()}</div>
                            <div className="flex-1">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{notice.priority} • {notice.date}</p>
                                <p className="text-sm font-bold text-slate-800">{notice.title}</p>
                            </div>
                        </div>
                    ))}
                    {notices.length === 0 && (
                      <div className="py-20 text-center">
                        <Megaphone size={48} className="mx-auto text-slate-200 mb-4" />
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No active announcements</p>
                      </div>
                    )}
                </div>
            </div>

            <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col h-full">
                    <h3 className="text-base font-black text-slate-900 mb-6 uppercase">{isFaculty ? 'Teaching Grid' : 'Class Timeline'}</h3>
                    <div className="flex-1 py-10 text-center border-2 border-dashed border-slate-100 rounded-[32px]">
                       <Calendar size={40} className="mx-auto text-slate-200 mb-4" />
                       <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-relaxed">Schedule has not <br/> been finalized yet.</p>
                    </div>
                    <button onClick={() => navigate(isFaculty ? '/faculty/academics/timetable' : '/student/academics/timetable')} className="w-full mt-6 py-4 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center">
                        Weekly Timetable <ArrowRight size={14} className="ml-2" />
                    </button>
                </div>
            </div>
          </div>
        </>
      )}

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="fixed inset-0" onClick={() => setSelectedNotice(null)} />
          <div className="relative bg-white rounded-[32px] shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 my-auto">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-xl ${selectedNotice.priority === 'HIGH' ? 'bg-red-100 text-red-600' : 'bg-brand-100 text-brand-600'}`}>
                  <Megaphone size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Official Broadcast • {selectedNotice.date}</p>
                  <h2 className="text-xl font-black text-slate-900 tracking-tight">{selectedNotice.title}</h2>
                </div>
              </div>
              <button 
                onClick={() => setSelectedNotice(null)}
                className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-slate-900 transition-all shadow-sm"
              >
                <ChevronDown size={24} className="rotate-180" />
              </button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 font-medium leading-relaxed whitespace-pre-wrap">
                  {selectedNotice.content}
                </p>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest">Priority: {selectedNotice.priority}</span>
                <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest">Target: {selectedNotice.targetRoles.length === 4 ? 'All' : selectedNotice.targetRoles.join(', ')}</span>
              </div>
              <button 
                onClick={() => setSelectedNotice(null)}
                className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col md:flex-row items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-auto">
         <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2"><User size={12} className="text-slate-400" /><span>Academic Session: <span className="text-slate-900 font-black">2024-2025 (ODD)</span></span></div>
            <div className="h-4 w-px bg-slate-200"></div>
            <div className="flex items-center space-x-2"><Calendar size={12} className="text-slate-400" /><span>Status: <span className="text-emerald-600 font-black">Active</span></span></div>
         </div>
         <div className="mt-4 md:mt-0">© 2024 {assets.universityName} • {abbreviation} ERP Suite</div>
      </div>
    </div>
  );
};

export default Dashboard;
