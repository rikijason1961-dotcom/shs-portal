
import React, { useState, useEffect } from 'react';
import { 
  Users, Search, CheckCircle, XCircle, Clock, 
  ChevronRight, Save, UserCheck, UserX, AlertCircle,
  Timer, UsersRound, CalendarCheck, Zap, MoreHorizontal,
  ChevronDown, Filter, RefreshCw
} from 'lucide-react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';
import { UserRole, Student } from '../../types';

interface StudentRow {
  id: string;
  name: string;
  enrollment: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
  percentage: number;
  histPresent: number;
  histTotal: number;
  avatar: string;
}

const AttendanceControl: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState('Computer Science');
  const [selectedBranch, setSelectedBranch] = useState('B.Tech');
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [selectedSubject, setSelectedSubject] = useState('Software Engineering');
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [saved, setSaved] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);

  const fetchInitialData = async () => {
    const availableSubjects = DataService.getSubjects();
    const subjectNames = availableSubjects.map(s => s.name);
    setSubjects(subjectNames);
    if (subjectNames.length > 0 && !subjectNames.includes(selectedSubject)) {
      setSelectedSubject(subjectNames[0]);
    }
  };

  const fetchStudents = async () => {
    setIsFetching(true);
    try {
      const filteredStudents = DataService.getStudentsByFilter(selectedDept, selectedBranch, selectedSemester);
      
      const studentRows: StudentRow[] = await Promise.all(filteredStudents.map(async (s) => {
        const attendance = await DataService.getStudentAttendance(s.id);
        const subjectAtt = attendance[selectedSubject] || { present: 0, total: 0 };
        
        // Calculate initial percentage including the default 'PRESENT' status
        const initialStatus: 'PRESENT' | 'ABSENT' | 'LATE' = 'PRESENT';
        const newPresent = subjectAtt.present + 1;
        const newTotal = subjectAtt.total + 1;
        const percentage = Math.round((newPresent / newTotal) * 100);

        return {
          id: s.id,
          name: s.name,
          enrollment: s.enrollmentNo || s.studentId || 'N/A',
          status: initialStatus,
          percentage: percentage,
          histPresent: subjectAtt.present,
          histTotal: subjectAtt.total,
          avatar: s.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=random`
        };
      }));

      setStudents(studentRows);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedSubject) {
      fetchStudents();
    }
  }, [selectedSubject, selectedDept, selectedBranch, selectedSemester]);

  const toggleStatus = (studentId: string, newStatus: 'PRESENT' | 'ABSENT' | 'LATE') => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const isPresent = newStatus === 'PRESENT' || newStatus === 'LATE';
        const newPresent = s.histPresent + (isPresent ? 1 : 0);
        const newTotal = s.histTotal + 1;
        const newPercentage = Math.round((newPresent / newTotal) * 100);
        return { ...s, status: newStatus, percentage: newPercentage };
      }
      return s;
    }));
    setSaved(false);
  };

  const markAllPresent = () => {
    setStudents(prev => prev.map(s => {
      const newPresent = s.histPresent + 1;
      const newTotal = s.histTotal + 1;
      const newPercentage = Math.round((newPresent / newTotal) * 100);
      return { ...s, status: 'PRESENT', percentage: newPercentage };
    }));
    setSaved(false);
  };

  const handleSave = async () => {
    if (students.length === 0) return;
    
    setIsLoading(true);
    try {
      const records = students.map(s => ({
        studentId: s.id,
        subject: selectedSubject,
        status: s.status
      }));
      
      await DataService.markAttendance(records);
      setSaved(true);
      
      // Refresh to show updated percentages
      await fetchStudents();
      
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Error saving attendance:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.enrollment.includes(searchTerm)
  );

  const presentCount = students.filter(s => s.status === 'PRESENT' || s.status === 'LATE').length;
  const avgAttendance = students.length > 0 
    ? Math.round(students.reduce((acc, s) => acc + s.percentage, 0) / students.length)
    : 0;

  return (
    <div className="p-5 animate-fade-in max-w-7xl mx-auto space-y-5">
      {/* Compact Header */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 text-brand-400 rounded-full text-[8px] font-black uppercase tracking-widest mb-2">
                <div className="w-1 h-1 bg-brand-500 rounded-full animate-pulse"></div>
                <span>Session Log Control</span>
              </div>
              <h1 className="text-xl font-black tracking-tight uppercase">{selectedSubject}</h1>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                {selectedDept} • {selectedBranch} • Semester {selectedSemester}
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <Button 
                onClick={handleSave} 
                isLoading={isLoading} 
                className={`h-10 px-6 rounded-xl text-[10px] shadow-lg ${saved ? 'bg-emerald-600' : 'bg-brand-600'}`}
              >
                {saved ? <CheckCircle size={14} className="mr-2" /> : <Save size={14} className="mr-2" />}
                {saved ? 'SYNCED' : 'SYNC LOGS'}
              </Button>
            </div>
          </div>

          {/* New Filters Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-white/5">
            <div className="space-y-1.5">
              <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
              <div className="relative">
                <select 
                  value={selectedDept} 
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer appearance-none pr-10"
                >
                  <option className="bg-slate-900">Computer Science</option>
                  <option className="bg-slate-900">Management</option>
                  <option className="bg-slate-900">Agriculture</option>
                  <option className="bg-slate-900">Legal Studies</option>
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Branch</label>
              <div className="relative">
                <select 
                  value={selectedBranch} 
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer appearance-none pr-10"
                >
                  <option className="bg-slate-900">B.Tech</option>
                  <option className="bg-slate-900">M.Tech</option>
                  <option className="bg-slate-900">BCA</option>
                  <option className="bg-slate-900">MCA</option>
                  <option className="bg-slate-900">MBA</option>
                  <option className="bg-slate-900">BBA</option>
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Semester</label>
              <div className="relative">
                <select 
                  value={selectedSemester} 
                  onChange={(e) => setSelectedSemester(parseInt(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer appearance-none pr-10"
                >
                  {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s} className="bg-slate-900">{s}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
              <div className="relative">
                <select 
                  value={selectedSubject} 
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer appearance-none pr-10"
                >
                  {subjects.map(s => <option key={s} value={s} className="bg-slate-900">{s}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Total Present</p>
                <h4 className="text-2xl font-black text-slate-900">{presentCount}</h4>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><UserCheck size={20} /></div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Avg. Attendance</p>
                <h4 className="text-2xl font-black text-brand-600">{avgAttendance}%</h4>
              </div>
              <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center"><Zap size={20} /></div>
          </div>
          <div className="md:col-span-2 bg-slate-50 p-5 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-[9px] font-black text-slate-900 uppercase tracking-widest">Efficiency Tool</p>
                <p className="text-[9px] text-slate-500 font-medium uppercase mt-0.5">Bulk update all records to 'Present'</p>
              </div>
              <button onClick={markAllPresent} className="px-5 py-2 bg-white border border-slate-200 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-sm">Mark All Present</button>
          </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
           <div className="relative w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search Identity..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-bold outline-none focus:ring-4 focus:ring-brand-500/5 transition-all" 
              />
           </div>
           <div className="flex items-center space-x-2">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Showing {filteredStudents.length} Students</span>
           </div>
        </div>

        <div className="overflow-x-auto">
          {isFetching ? (
            <div className="py-20 text-center">
              <RefreshCw size={32} className="mx-auto text-brand-600 animate-spin mb-4" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Loading Student Roster...</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-white border-b border-slate-50 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                  <th className="px-6 py-4 text-left">Student Profile</th>
                  <th className="px-6 py-4 text-center">Enrollment</th>
                  <th className="px-6 py-4 text-center">Agg. Log</th>
                  <th className="px-6 py-4 text-center">Attendance Status</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-3">
                      <div className="flex items-center space-x-3">
                        <img src={s.avatar} className="w-8 h-8 rounded-lg border border-slate-100 object-cover" alt="" />
                        <div>
                          <p className="text-[11px] font-black text-slate-900 leading-none">{s.name}</p>
                          <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">Computer Science</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <span className="text-[10px] font-black text-slate-600">{s.enrollment}</span>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <span className={`text-[10px] font-black ${s.percentage < 75 ? 'text-red-500' : 'text-emerald-600'}`}>{s.percentage}%</span>
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center justify-center space-x-1">
                        {[
                          { id: 'PRESENT', label: 'P', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
                          { id: 'LATE', label: 'L', color: 'bg-orange-50 text-orange-600 border-orange-100' },
                          { id: 'ABSENT', label: 'A', color: 'bg-red-50 text-red-600 border-red-100' }
                        ].map(type => (
                          <button
                            key={type.id}
                            onClick={() => toggleStatus(s.id, type.id as any)}
                            className={`w-8 h-8 rounded-lg text-[9px] font-black transition-all border ${s.status === type.id ? type.color + ' shadow-sm' : 'bg-slate-50 text-slate-300 border-transparent hover:bg-slate-100'}`}
                          >
                            {type.label}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-3 text-right">
                      <button className="p-1.5 text-slate-300 hover:text-slate-900 transition-colors"><MoreHorizontal size={14} /></button>
                    </td>
                  </tr>
                ))}
                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-20 text-center">
                      <Users size={40} className="mx-auto text-slate-200 mb-4" />
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No students found in this batch</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AttendanceControl;
