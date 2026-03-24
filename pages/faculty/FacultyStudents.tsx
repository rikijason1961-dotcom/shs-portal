import React, { useState, useEffect } from 'react';
import { Search, Filter, Mail, MessageSquare, ChevronRight, UserCheck, TrendingUp, Info, RefreshCw, Users, Printer } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { UserRole, Student } from '../../types';

const FacultyStudents: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      setIsLoading(true);
      try {
        const allUsers = DataService.getAllUsers();
        const allStudents = allUsers.filter(u => u.role === UserRole.STUDENT) as Student[];
        
        const studentData = await Promise.all(allStudents.map(async (s) => {
          const attendance = await DataService.getStudentAttendance(s.id);
          // Calculate overall attendance across all subjects
          const subjects = Object.values(attendance);
          const totalPresent = subjects.reduce((acc, curr) => acc + (curr.present || 0), 0);
          const totalClasses = subjects.reduce((acc, curr) => acc + (curr.total || 0), 0);
          const attendancePercentage = totalClasses > 0 ? Math.round((totalPresent / totalClasses) * 100) : 0;

          return {
            id: s.id,
            name: s.name,
            roll: s.enrollmentNo || s.studentId || 'N/A',
            attendance: attendancePercentage,
            status: s.status || 'ACTIVE',
            marks: s.cgpa?.toFixed(1) || '0.0',
            avatar: s.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random`
          };
        }));
        
        setStudents(studentData);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.roll.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Student Directory</h1>
          <p className="text-slate-500 font-medium">B.Tech CSE Semester VI - Batch A</p>
        </div>
        <div className="flex items-center space-x-3">
           <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search name or roll no..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 w-64 lg:w-80 shadow-sm" 
              />
           </div>
           <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600 shadow-sm transition-all"><Filter size={20} /></button>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="py-20 text-center">
              <RefreshCw size={32} className="mx-auto text-indigo-600 animate-spin mb-4" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Loading Student Directory...</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="p-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Information</th>
                  <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Enrollment</th>
                  <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance</th>
                  <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">CGPA (Last Sem)</th>
                  <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="p-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-indigo-50/20 transition-all group">
                    <td className="p-8">
                      <div className="flex items-center space-x-4">
                         <img 
                           src={s.avatar} 
                           className="h-11 w-11 rounded-2xl object-cover border border-slate-100" 
                           alt="" 
                         />
                         <div>
                            <p className="font-black text-slate-900 leading-none">{s.name}</p>
                            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">CSE • Regular</p>
                         </div>
                      </div>
                    </td>
                    <td className="p-8 text-center font-black text-slate-600 text-xs">{s.roll}</td>
                    <td className="p-8 text-center">
                      <div className="flex flex-col items-center">
                         <span className={`text-sm font-black ${s.attendance < 75 ? 'text-red-500' : 'text-emerald-500'}`}>{s.attendance}%</span>
                         <div className="w-16 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                            <div className={`h-full ${s.attendance < 75 ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${s.attendance}%` }}></div>
                         </div>
                      </div>
                    </td>
                    <td className="p-8 text-center font-black text-slate-800">{s.marks}</td>
                    <td className="p-8 text-center">
                      <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border ${s.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : s.status === 'PROVISIONAL' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                         {s.status}
                      </span>
                    </td>
                    <td className="p-8 text-right">
                      <div className="flex items-center justify-end space-x-2">
                         <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"><MessageSquare size={14} /></button>
                         <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-sm"><Info size={14} /></button>
                         <ChevronRight size={18} className="text-slate-200 group-hover:text-indigo-400 transition-colors ml-2" />
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-20 text-center">
                      <Users size={40} className="mx-auto text-slate-200 mb-4" />
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No students found in the directory</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
        <div className="p-10 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Database records: Showing {filtered.length} of {students.length} students</p>
           <button 
             onClick={() => window.print()}
             className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] hover:underline flex items-center gap-2"
           >
             <Printer size={12} /> Preview & Print List
           </button>
        </div>
      </div>
    </div>
  );
};

export default FacultyStudents;