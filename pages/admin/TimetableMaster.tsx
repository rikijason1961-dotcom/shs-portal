import React, { useState } from 'react';
/* Added ArrowRight icon to imports */
import { Calendar, Clock, MapPin, User, Search, Filter, Plus, Download, ShieldAlert, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';

const TimetableMaster: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState('CSE');

  const conflicts = [
    { id: 1, room: 'Lab 102', time: '09:00 AM - 10:00 AM', conflict: 'CS101 vs CS305', gravity: 'HIGH' },
    { id: 2, room: 'Hall A', time: '11:00 AM - 12:00 PM', conflict: 'BBA-102 vs BBA-401', gravity: 'MEDIUM' },
  ];

  return (
    <div className="p-8 animate-fade-in max-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Master Timetable</h1>
          <p className="text-slate-500 font-medium">Orchestrate university-wide academic scheduling.</p>
        </div>
        <div className="flex items-center space-x-3">
           <select 
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-slate-900/5 shadow-sm"
           >
              <option value="CSE">Computer Science</option>
              <option value="BBA">Management</option>
              <option value="LAW">Legal Studies</option>
           </select>
           <Button className="bg-slate-900 hover:bg-slate-800 shadow-xl px-8">
              <Plus size={18} className="mr-2" /> Assign Slot
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-8 overflow-hidden">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Weekly Grid - {selectedDept}</h3>
                  <div className="flex items-center space-x-4">
                     <div className="flex items-center space-x-2 text-[10px] font-black text-slate-400">
                        <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                        <span>Lecture</span>
                     </div>
                     <div className="flex items-center space-x-2 text-[10px] font-black text-slate-400">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span>Practical</span>
                     </div>
                  </div>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                     <thead>
                        <tr>
                           <th className="p-4 border-b border-r border-slate-50 bg-slate-50/50"></th>
                           {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                              <th key={day} className="p-4 border-b border-r border-slate-50 bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest">{day}</th>
                           ))}
                        </tr>
                     </thead>
                     <tbody>
                        {['09:00', '10:00', '11:00', '12:00', '02:00'].map(time => (
                           <tr key={time}>
                              <td className="p-4 border-b border-r border-slate-50 bg-slate-50/50 text-[10px] font-black text-slate-600">{time}</td>
                              {[1, 2, 3, 4, 5].map(day => (
                                 <td key={day} className="p-2 border-b border-r border-slate-50 h-24 min-w-[140px] hover:bg-slate-50 transition-colors cursor-pointer group relative">
                                    <div className="h-full flex items-center justify-center opacity-0 group-hover:opacity-100">
                                       <Plus size={16} className="text-slate-300" />
                                    </div>
                                 </td>
                              ))}
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         </div>

         <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-8">
               <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center">
                  <ShieldAlert size={18} className="mr-2 text-red-600" /> Resource Conflicts
               </h3>
               <div className="space-y-4">
                  {conflicts.map((c) => (
                     <div key={c.id} className="p-4 bg-red-50 border border-red-100 rounded-2xl">
                        <div className="flex items-center justify-between mb-2">
                           <span className="text-[8px] font-black text-red-600 uppercase tracking-widest px-2 py-0.5 bg-white rounded border border-red-100">{c.gravity} GRAVITY</span>
                           <span className="text-[10px] font-bold text-slate-400">{c.room}</span>
                        </div>
                        <p className="text-xs font-black text-slate-800 leading-tight mb-1">{c.conflict}</p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase">{c.time}</p>
                        <button className="mt-3 text-[9px] font-black text-red-600 uppercase tracking-widest hover:underline flex items-center">Resolve Now <ArrowRight size={10} className="ml-1" /></button>
                     </div>
                  ))}
               </div>
            </div>

            <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden">
               <div className="relative z-10">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Scheduling Stats</h3>
                  <div className="space-y-6">
                     <div className="flex justify-between items-center">
                        <p className="text-[10px] font-black uppercase text-slate-500">Utilization</p>
                        <p className="text-lg font-black">92%</p>
                     </div>
                     <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div className="w-[92%] h-full bg-brand-500"></div>
                     </div>
                     <div className="flex justify-between items-center">
                        <p className="text-[10px] font-black uppercase text-slate-500">Unassigned</p>
                        <p className="text-lg font-black text-orange-400">04</p>
                     </div>
                  </div>
                  <button className="w-full mt-10 py-4 bg-white text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-slate-100 transition-all flex items-center justify-center">
                     <Download size={14} className="mr-2" /> Export Global Map
                  </button>
               </div>
               <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 blur-[80px] rounded-full -mr-20 -mt-20"></div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default TimetableMaster;
