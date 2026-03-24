
import React, { useState, useEffect } from 'react';
import { Users, Search, Filter, Edit, Trash2, X, UserPlus, ShieldCheck, CheckCircle2, AlertCircle, Fingerprint, BadgeCheck, Clock, Mail, Hash, BookOpen } from 'lucide-react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../types';

const StudentDirectory: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterProgram, setFilterProgram] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [editingStudent, setEditingStudent] = useState<any>(null);
  
  const navigate = useNavigate();

  const loadData = () => {
    const all = DataService.getAllUsers();
    setStudents(all.filter((u: any) => u.role === UserRole.STUDENT));
  };

  useEffect(() => {
    loadData();
    window.addEventListener('umu_data_update', loadData);
    return () => window.removeEventListener('umu_data_update', loadData);
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm('WARNING: PERMANENTLY purge this student from all university registries?')) {
      await DataService.deleteUser(id);
      loadData();
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await DataService.updateUser(editingStudent.id, editingStudent);
    setEditingStudent(null);
    loadData();
  };

  const filtered = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         s.enrollmentNo?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProg = filterProgram === 'ALL' || s.program?.includes(filterProgram);
    const matchesStatus = filterStatus === 'ALL' || s.status === filterStatus;
    
    return matchesSearch && matchesProg && matchesStatus;
  });

  const programs = Array.from(new Set(students.map(s => s.program).filter(Boolean)));

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Learner Registry</h1>
          <p className="text-slate-500 font-medium uppercase text-xs tracking-widest mt-1">Lifecycle Governance • {students.length} Total Records</p>
        </div>
        <div className="flex items-center space-x-3">
           <Button onClick={() => navigate('/signup')} className="bg-slate-900 shadow-xl px-10 rounded-2xl">
              <UserPlus size={18} className="mr-2" /> Register New
           </Button>
        </div>
      </div>

      {/* SEARCH & FILTER BAR */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-premium p-6 flex flex-col lg:flex-row gap-4">
         <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
               type="text" 
               placeholder="Search by Name or Enrollment..." 
               value={searchTerm}
               onChange={e => setSearchTerm(e.target.value)}
               className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-brand-500/5 font-bold transition-all"
            />
         </div>
         <div className="flex flex-wrap gap-3">
            <select 
               value={filterProgram}
               onChange={e => setFilterProgram(e.target.value)}
               className="px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-black text-[10px] uppercase outline-none"
            >
               <option value="ALL">All Programs</option>
               {programs.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <select 
               value={filterStatus}
               onChange={e => setFilterStatus(e.target.value)}
               className="px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-black text-[10px] uppercase outline-none"
            >
               <option value="ALL">All Status</option>
               <option value="PROVISIONAL">Applicants</option>
               <option value="ACTIVE">Enrolled</option>
            </select>
         </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
               <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Profile</th>
                  <th className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Lifecycle</th>
                  <th className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Registry ID</th>
                  <th className="px-10 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Operations</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
               {filtered.map((s) => (
                 <tr key={s.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="px-10 py-6">
                       <div className="flex items-center space-x-4">
                          <img src={s.avatar} className="h-12 w-12 rounded-2xl border border-slate-100 object-cover shadow-sm" />
                          <div>
                             <p className="text-sm font-black text-slate-900 leading-none">{s.name}</p>
                             <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest">{s.program} • SEM {s.semester}</p>
                          </div>
                       </div>
                    </td>
                    <td className="px-10 py-6 text-center">
                       <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase flex items-center justify-center gap-1.5 border ${s.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
                          {s.status === 'ACTIVE' ? <BadgeCheck size={12} /> : <Clock size={12} />} {s.status}
                       </span>
                    </td>
                    <td className="px-10 py-6 text-center font-black text-slate-600 text-xs">
                       {s.studentId || 'PENDING'}
                    </td>
                    <td className="px-10 py-6 text-right">
                       <div className="flex items-center justify-end space-x-2">
                          <button onClick={() => setEditingStudent(s)} className="p-3 bg-brand-50 text-brand-600 hover:bg-brand-600 hover:text-white rounded-2xl transition-all shadow-sm"><Edit size={18} /></button>
                          <button onClick={() => handleDelete(s.id)} className="p-3 bg-red-50 text-red-400 hover:bg-red-500 hover:text-white rounded-2xl transition-all shadow-sm"><Trash2 size={18} /></button>
                       </div>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* UPDATE MODAL */}
      {editingStudent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
           <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setEditingStudent(null)} />
           <form onSubmit={handleUpdate} className="relative bg-white w-full max-w-lg rounded-[48px] shadow-2xl overflow-hidden animate-slide-up my-auto">
              <div className="p-10 bg-slate-900 text-white flex justify-between items-center">
                 <div><h3 className="text-xl font-black uppercase tracking-widest">Edit Academic Record</h3><p className="text-[10px] text-slate-500 uppercase mt-2">Dossier Revision</p></div>
                 <button type="button" onClick={() => setEditingStudent(null)} className="p-3 bg-white/10 rounded-2xl hover:bg-white/20 transition-all"><X size={20} /></button>
              </div>
              <div className="p-10 space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input required value={editingStudent.name} onChange={e => setEditingStudent({...editingStudent, name: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Status</label>
                       <select value={editingStudent.status} onChange={e => setEditingStudent({...editingStudent, status: e.target.value})} className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold">
                          <option value="PROVISIONAL">Applicant</option>
                          <option value="ACTIVE">Enrolled</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Fees Dues (₹)</label>
                       <input type="number" value={editingStudent.feesDue} onChange={e => setEditingStudent({...editingStudent, feesDue: parseInt(e.target.value)})} className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold" />
                    </div>
                 </div>
                 <Button type="submit" className="w-full py-5 rounded-2xl bg-slate-900 shadow-xl mt-4">Save Registry Updates</Button>
              </div>
           </form>
        </div>
      )}
    </div>
  );
};

export default StudentDirectory;
