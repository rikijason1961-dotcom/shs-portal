import React, { useState, useEffect } from 'react';
import { Plus, ClipboardList, Clock, CheckCircle2, AlertCircle, Calendar, Send, FileText } from 'lucide-react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';

const FacultyAssignments: React.FC = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [formData, setFormData] = useState({ title: '', subject: 'Data Structures', deadline: '' });

  useEffect(() => {
    const load = async () => {
        const data = await DataService.getAssignments();
        setAssignments(data);
    };
    load();
    window.addEventListener('umu_data_update', load);
    return () => window.removeEventListener('umu_data_update', load);
  }, []);

  const handleCreate = async () => {
    setIsLoading(true);
    await DataService.publishAssignment({
      ...formData,
      submitted: 0,
      total: 42,
      status: 'ACTIVE',
      faculty: 'Faculty'
    });
    setIsLoading(false);
    setIsCreating(false);
  };

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Assignment Portal</h1>
          <p className="text-slate-500 font-medium">Create and monitor student academic tasks.</p>
        </div>
        <Button onClick={() => setIsCreating(!isCreating)} className="bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20 px-10">
           {isCreating ? 'View Active Tasks' : <> <Plus size={18} className="mr-2" /> New Dispatch </>}
        </Button>
      </div>

      {isCreating ? (
        <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-10 max-w-3xl mx-auto animate-slide-up">
           <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center">
              <Send size={20} className="mr-2 text-indigo-600" /> Dispatch New Assignment
           </h3>
           <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                 <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Subject</label>
                    <select value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold">
                       <option>Data Structures</option>
                       <option>DBMS</option>
                       <option>Software Eng.</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Deadline Date</label>
                    <input type="date" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold" />
                 </div>
              </div>
              <div>
                 <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Task Title</label>
                 <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Implementation of Graph Algorithms" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold text-slate-800" />
              </div>
              <div className="flex items-center justify-end pt-6">
                 <Button onClick={handleCreate} isLoading={isLoading} className="px-12 py-4 shadow-xl">Broadcast Assignment</Button>
              </div>
           </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
           {assignments.map((a) => (
             <div key={a.id} className="bg-white rounded-[32px] border border-slate-200 p-8 shadow-sm hover:border-indigo-400 transition-all flex flex-col md:flex-row md:items-center justify-between gap-8 relative overflow-hidden">
                <div className="flex items-start space-x-6 relative z-10">
                   <div className={`p-4 rounded-2xl flex items-center justify-center transition-colors bg-indigo-50 text-indigo-600`}>
                      <ClipboardList size={24} />
                   </div>
                   <div>
                      <div className="flex items-center space-x-3 mb-2">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{a.subject}</span>
                         <span className={`px-2.5 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600`}>{a.status}</span>
                      </div>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight">{a.title}</h3>
                      <div className="flex items-center text-xs font-bold text-slate-400 mt-3">
                         <Calendar size={14} className="mr-2" /> Due: {a.deadline}
                      </div>
                   </div>
                </div>
                <div className="flex flex-wrap items-center gap-10 relative z-10">
                   <div className="text-center">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Submissions</p>
                      <p className="text-xl font-black text-slate-900">{a.submitted} <span className="text-xs text-slate-300">/ {a.total}</span></p>
                   </div>
                   <button className="px-6 py-3 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-sm">Review & Grade</button>
                </div>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default FacultyAssignments;