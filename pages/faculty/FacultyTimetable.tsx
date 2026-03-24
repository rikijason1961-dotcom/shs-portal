import React from 'react';
import { Calendar, Clock, MapPin, Layers, Briefcase, Filter, Download, User, Building2, GraduationCap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const FacultyTimetable: React.FC = () => {
  const { user } = useAuth();
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const slots = ['09:00', '10:00', '11:00', '12:00', '02:00', '03:00'];

  const schedule = [
    { day: 'Monday', time: '09:00', subject: 'Data Structures', class: 'VI-A', room: 'Lab 102', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
    { day: 'Monday', time: '11:00', subject: 'DBMS', class: 'VI-B', room: 'Lab 205', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
    { day: 'Tuesday', time: '10:00', subject: 'Software Eng.', class: 'VI-A', room: 'Hall 3', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
    { day: 'Wednesday', time: '09:00', subject: 'Data Structures', class: 'IV-C', room: 'Lab 102', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
    { day: 'Thursday', time: '12:00', subject: 'Research Sync', class: 'PhD-G', room: 'Meeting Hall', color: 'bg-orange-50 border-orange-200 text-orange-700' },
    { day: 'Friday', time: '02:00', subject: 'Eng. Maths', class: 'II-B', room: 'Hall 1', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      {/* Page Header (Hidden on Print) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4 print-hidden">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Teaching Schedule</h1>
          <p className="text-slate-500 font-medium">Session: Winter ODD 2024 | Personal Academic Grid</p>
        </div>
        <div className="flex items-center space-x-3">
           <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600 shadow-sm transition-all"><Filter size={20} /></button>
           <button 
            onClick={handlePrint}
            className="flex items-center px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all"
           >
              <Download size={16} className="mr-2" /> Download / Print PDF
           </button>
        </div>
      </div>

      {/* Institutional Header (Visible on Print) */}
      <div className="hidden print:flex items-center justify-between border-b-2 border-slate-900 pb-8 mb-10">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
            <Building2 size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Usha Martin University</h2>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Office of Faculty Affairs • Ranchi</p>
          </div>
        </div>
        <div className="text-right">
          <h3 className="text-lg font-black text-slate-900 uppercase">Faculty Timetable</h3>
          <p className="text-xs font-bold text-slate-500">Academic Session 2024-25</p>
        </div>
      </div>

      {/* Faculty Info Card */}
      <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-8 no-shadow no-border-radius">
         <div className="flex items-center space-x-6">
            <div className="w-20 h-20 rounded-3xl overflow-hidden border-2 border-slate-100 shadow-sm">
               <img src={user?.avatar} className="w-full h-full object-cover" alt="Faculty" />
            </div>
            <div>
               <h3 className="text-2xl font-black text-slate-900 tracking-tight">{user?.name}</h3>
               <div className="flex flex-wrap gap-4 mt-2">
                  <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                     <Briefcase size={14} className="mr-1.5 text-indigo-500" /> {(user as any).department || 'Computer Science'}
                  </div>
                  <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                     <GraduationCap size={14} className="mr-1.5 text-emerald-500" /> {(user as any).designation || 'Associate Professor'}
                  </div>
                  <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                     <User size={14} className="mr-1.5 text-brand-500" /> EMP ID: UMU_FAC_2041
                  </div>
               </div>
            </div>
         </div>
         <div className="hidden md:block text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Teaching Load</p>
            <p className="text-3xl font-black text-indigo-600">18 hrs <span className="text-sm font-bold text-slate-300">/ wk</span></p>
         </div>
      </div>

      {/* Main Timetable Grid */}
      <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden no-shadow no-border-radius">
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        <th className="p-6 border-b border-r border-slate-50 bg-slate-50/50"></th>
                        {days.map(day => (
                            <th key={day} className="p-6 border-b border-r border-slate-50 bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{day}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {slots.map(time => (
                        <tr key={time}>
                            <td className="p-6 border-b border-r border-slate-50 bg-slate-50/50 text-[10px] font-black text-slate-600">{time}</td>
                            {days.map(day => {
                                const entry = schedule.find(s => s.day === day && s.time === time);
                                return (
                                    <td key={day} className="p-3 border-b border-r border-slate-50 h-32 min-w-[200px]">
                                        {entry ? (
                                            <div className={`h-full p-4 rounded-3xl border-2 ${entry.color} flex flex-col justify-between shadow-sm relative overflow-hidden group hover:scale-[1.02] transition-transform`}>
                                                <div className="relative z-10">
                                                    <div className="flex items-center justify-between mb-2">
                                                       <p className="font-black text-xs leading-tight">{entry.subject}</p>
                                                       <span className="text-[8px] font-black opacity-60 bg-white/50 px-1.5 py-0.5 rounded uppercase">{entry.class}</span>
                                                    </div>
                                                    <div className="flex items-center text-[10px] font-bold opacity-70">
                                                        <MapPin size={10} className="mr-1" /> {entry.room}
                                                    </div>
                                                </div>
                                                <div className="absolute -bottom-2 -right-2 opacity-5 transition-transform group-hover:scale-125 print-hidden">
                                                    <Briefcase size={60} />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="h-full flex items-center justify-center opacity-5">
                                                <div className="h-1.5 w-1.5 rounded-full bg-slate-400"></div>
                                            </div>
                                        )}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center space-x-8 text-[10px] font-black text-slate-300 uppercase tracking-widest print-hidden">
         <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-indigo-400 mr-2"></div> CORE LECTURE</div>
         <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></div> PRACTICAL LAB</div>
         <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-orange-400 mr-2"></div> SPECIAL SESSION</div>
      </div>

      {/* Footer Info (Visible on Print) */}
      <div className="hidden print:block mt-12 pt-8 border-t border-slate-100 text-center">
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Digitally Generated by UMU ERP Portal v4.8 • Confirmed Academic Records</p>
      </div>
    </div>
  );
};

export default FacultyTimetable;