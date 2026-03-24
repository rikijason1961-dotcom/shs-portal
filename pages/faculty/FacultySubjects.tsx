
import React from 'react';
import { BookOpen, Users, Clock, ArrowRight, Download, FileText, Settings, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FacultySubjects: React.FC = () => {
  const navigate = useNavigate();
  const subjects = [
    { code: 'CS301', name: 'Software Engineering', dept: 'CSE', sem: 'VI', strength: 42, hours: '12/40', status: 'ON_TRACK' },
    { code: 'CS305', name: 'Database Management Systems', dept: 'CSE', sem: 'VI', strength: 40, hours: '18/40', status: 'AHEAD' },
    { code: 'CS202', name: 'Data Structures', dept: 'CSE', sem: 'IV', strength: 38, hours: '30/40', status: 'ON_TRACK' },
    { code: 'MA101', name: 'Engineering Maths', dept: 'Basic Science', sem: 'II', strength: 55, hours: '10/45', status: 'DELAYED' },
  ];

  return (
    <div className="p-6 animate-fade-in max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">Assigned Academic Load</h1>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">Institutional Session: 2024-25 ODD Cycle</p>
        </div>
        <button className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-800 shadow-xl transition-all flex items-center">
          <Download size={14} className="mr-2" /> Download Scheme
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {subjects.map((sub, i) => (
          <div key={i} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 group hover:border-brand-600 transition-all relative overflow-hidden">
            <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center font-black text-sm border border-slate-100 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500">
                            {sub.code.substring(0, 2)}
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-brand-600 uppercase tracking-widest">{sub.code}</p>
                            <h3 className="text-lg font-black text-slate-900 leading-tight">{sub.name}</h3>
                        </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-[0.1em] border ${sub.status === 'ON_TRACK' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : sub.status === 'AHEAD' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                        {sub.status.replace('_', ' ')}
                    </span>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Strength</p>
                        <p className="text-base font-black text-slate-900">{sub.strength}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Semester</p>
                        <p className="text-base font-black text-slate-900">{sub.sem}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Progress</p>
                        <p className="text-base font-black text-slate-900">{sub.hours}</p>
                    </div>
                </div>

                <div className="flex space-x-2">
                    <button 
                      onClick={() => navigate('/faculty/academics/attendance')}
                      className="flex-1 h-10 bg-brand-600 text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-lg hover:bg-brand-700 transition-all flex items-center justify-center"
                    >
                       <Users size={14} className="mr-2" /> Attendance
                    </button>
                    <button 
                      onClick={() => navigate('/faculty/exams/marks')}
                      className="px-4 h-10 bg-slate-900 text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center"
                    >
                       <BarChart3 size={14} />
                    </button>
                    <button className="px-4 h-10 bg-slate-50 text-slate-400 rounded-xl font-black text-[9px] uppercase tracking-widest border border-slate-200 hover:bg-slate-100 transition-all flex items-center justify-center">
                       <Settings size={14} />
                    </button>
                </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[60px] rounded-full -mr-16 -mt-16"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FacultySubjects;
