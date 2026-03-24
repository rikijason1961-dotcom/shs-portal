import React from 'react';
import { Calendar, Clock, MapPin, User, Printer } from 'lucide-react';

const TimeTable: React.FC = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const times = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00'];

  const schedule = [
    { day: 'Monday', time: '09:00', subject: 'Data Structures', room: 'Lab 102', faculty: 'Dr. Rajesh', color: 'bg-brand-50 border-brand-200 text-brand-700' },
    { day: 'Monday', time: '11:00', subject: 'Eng. Mathematics', room: 'Hall 201', faculty: 'Dr. Anita', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
    { day: 'Tuesday', time: '10:00', subject: 'Software Eng.', room: 'Room 303', faculty: 'Prof. Sinha', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
    { day: 'Wednesday', time: '09:00', subject: 'Database Systems', room: 'Lab 105', faculty: 'Dr. Kumar', color: 'bg-orange-50 border-orange-200 text-orange-700' },
  ];

  return (
    <div className="p-8 animate-fade-in">
        <div className="flex items-center justify-between mb-8">
            <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Academic Timetable</h1>
                <p className="text-slate-500 font-medium">Semester VI | Batch 2021-25</p>
            </div>
            <div className="flex space-x-2">
                <button 
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xl hover:bg-slate-800 flex items-center gap-2"
                >
                    <Printer size={14} /> Preview & Print
                </button>
                <button className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold shadow-glow">Sync to Google Calendar</button>
            </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr>
                            <th className="p-4 border-b border-r border-slate-100 bg-slate-50"></th>
                            {days.map(day => (
                                <th key={day} className="p-4 border-b border-r border-slate-100 bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">{day}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {times.map(time => (
                            <tr key={time}>
                                <td className="p-4 border-b border-r border-slate-100 bg-slate-50 text-[10px] font-black text-slate-600">{time}</td>
                                {days.map(day => {
                                    const entry = schedule.find(s => s.day === day && s.time === time);
                                    return (
                                        <td key={day} className="p-2 border-b border-r border-slate-100 h-28 min-w-[160px]">
                                            {entry ? (
                                                <div className={`h-full p-3 rounded-xl border ${entry.color} flex flex-col justify-between shadow-sm`}>
                                                    <div>
                                                        <p className="font-black text-xs leading-tight mb-1">{entry.subject}</p>
                                                        <div className="flex items-center text-[9px] font-bold opacity-70">
                                                            <MapPin size={10} className="mr-1" /> {entry.room}
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center text-[9px] font-bold opacity-70">
                                                        <User size={10} className="mr-1" /> {entry.faculty}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="h-full flex items-center justify-center opacity-10">
                                                    <div className="h-2 w-2 rounded-full bg-slate-200"></div>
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
    </div>
  );
};

export default TimeTable;