import React from 'react';
import { Calendar, Clock, MapPin, AlertCircle, FileText, Printer } from 'lucide-react';

const ExamSchedule: React.FC = () => {
  const schedule = [
    { date: 'Dec 12, 2024', day: 'Thursday', time: '10:00 AM - 01:00 PM', code: 'CS301', subject: 'Software Engineering', room: 'Hall A' },
    { date: 'Dec 14, 2024', day: 'Saturday', time: '10:00 AM - 01:00 PM', code: 'CS302', subject: 'Database Management Systems', room: 'Lab 102' },
    { date: 'Dec 16, 2024', day: 'Monday', time: '10:00 AM - 01:00 PM', code: 'CS303', subject: 'Microprocessors', room: 'Hall B' },
    { date: 'Dec 18, 2024', day: 'Wednesday', time: '10:00 AM - 01:00 PM', code: 'HU301', subject: 'Values & Ethics', room: 'Room 201' },
  ];

  return (
    <div className="p-8 animate-fade-in max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
            <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Examination Schedule</h1>
                <p className="text-slate-500 font-medium">End-Term Theory Examinations | Winter 2024</p>
            </div>
            <button 
                onClick={() => window.print()}
                className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all"
            >
                <Printer size={16} className="mr-2" /> Preview & Print Datesheet
            </button>
        </div>

        <div className="bg-red-50 border border-red-100 rounded-3xl p-6 mb-10 flex items-start text-red-700">
            <AlertCircle size={24} className="mr-4 mt-0.5 flex-shrink-0" />
            <div>
                <p className="font-black text-sm uppercase tracking-widest mb-1">Important Instructions</p>
                <ul className="text-sm font-medium space-y-1 opacity-80 list-disc ml-4">
                    <li>Report to the exam hall 30 minutes before commencement.</li>
                    <li>Carry original physical Admit Card and University ID.</li>
                    <li>Electronic gadgets, smartwatches, and programmable calculators are strictly prohibited.</li>
                </ul>
            </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
            {schedule.map((exam, i) => (
                <div key={i} className="bg-white rounded-[32px] border border-slate-200 p-8 shadow-sm hover:border-brand-400 transition-all group flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center">
                        <div className="h-16 w-16 bg-slate-50 rounded-2xl flex flex-col items-center justify-center mr-6 group-hover:bg-brand-50 transition-colors">
                            <span className="text-[10px] font-black text-slate-400 uppercase leading-none">{exam.date.split(' ')[0]}</span>
                            <span className="text-2xl font-black text-slate-900 group-hover:text-brand-600">{exam.date.split(' ')[1].replace(',', '')}</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{exam.code} • {exam.day}</p>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">{exam.subject}</h3>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-8">
                        <div className="flex items-center space-x-3">
                            <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400"><Clock size={18} /></div>
                            <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Duration</p>
                                <p className="text-xs font-bold text-slate-800">{exam.time}</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400"><MapPin size={18} /></div>
                            <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Venue</p>
                                <p className="text-xs font-bold text-slate-800">{exam.room}</p>
                            </div>
                        </div>
                        <button className="p-4 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-brand-600 group-hover:text-white transition-all">
                            <FileText size={20} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default ExamSchedule;