import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Search, Layers, Edit, Trash2, X, ChevronRight, Database, Download, ShieldCheck, AlertCircle } from 'lucide-react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';

const CourseManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'DEPTS' | 'SUBJECTS'>('SUBJECTS');
  const [subjects, setSubjects] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSub, setNewSub] = useState({ code: '', name: '', credits: 4, type: 'CORE' });

  const loadData = () => setSubjects(DataService.getSubjects());

  useEffect(() => {
    loadData();
    window.addEventListener('umu_data_update', loadData);
    return () => window.removeEventListener('umu_data_update', loadData);
  }, []);

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    await DataService.addSubject(newSub);
    setIsModalOpen(false);
    setNewSub({ code: '', name: '', credits: 4, type: 'CORE' });
  };

  const handleDeleteSubject = async (code: string) => {
    if (window.confirm('Delete subject and all related curriculum mapping?')) {
      await DataService.deleteSubject(code);
    }
  };

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Academic Architect</h1>
          <p className="text-slate-500 font-medium">Manage the core DNA of university programs.</p>
        </div>
        <div className="flex items-center space-x-3">
           <Button onClick={() => setIsModalOpen(true)} className="bg-slate-900 shadow-xl px-10">
              <Plus size={18} className="mr-2" /> Create {activeTab === 'DEPTS' ? 'Department' : 'Subject'}
           </Button>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden min-h-[500px]">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
           <div className="flex bg-slate-200/50 p-1.5 rounded-2xl">
             <button onClick={() => setActiveTab('SUBJECTS')} className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'SUBJECTS' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>Global Subjects</button>
             <button onClick={() => setActiveTab('DEPTS')} className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'DEPTS' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>Departments</button>
           </div>
        </div>

        <div className="overflow-x-auto">
          {activeTab === 'SUBJECTS' ? (
            <table className="w-full">
              <thead>
                <tr className="bg-white">
                  <th className="p-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Subject Code</th>
                  <th className="p-8 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Official Title</th>
                  <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                  <th className="p-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Credits</th>
                  <th className="p-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {subjects.map((s) => (
                  <tr key={s.code} className="hover:bg-slate-50 transition-all group">
                    <td className="p-8 font-black text-brand-600">{s.code}</td>
                    <td className="p-8 font-bold text-slate-900">{s.name}</td>
                    <td className="p-8 text-center"><span className="px-3 py-1 bg-slate-100 rounded-lg text-[9px] font-black uppercase">{s.type}</span></td>
                    <td className="p-8 text-center font-black text-slate-900">{s.credits}</td>
                    <td className="p-8 text-right">
                       <button onClick={() => handleDeleteSubject(s.code)} className="p-2.5 text-slate-300 hover:text-red-600 hover:bg-white rounded-xl transition-all shadow-sm"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-20 text-center text-slate-300 font-black uppercase tracking-widest">Department management module online soon...</div>
          )}
        </div>
      </div>

      {/* Add Subject Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
           <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
           <form onSubmit={handleAddSubject} className="relative bg-white w-full max-w-lg rounded-[48px] shadow-2xl overflow-hidden animate-slide-up border border-slate-100 my-auto">
              <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                 <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Define New Subject</h3>
                 <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl"><X size={24} /></button>
              </div>
              <div className="p-10 space-y-6">
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject Code</label>
                       <input required value={newSub.code} onChange={e => setNewSub({...newSub, code: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold uppercase" placeholder="e.g. CS101" />
                    </div>
                    <div className="space-y-2">
                       <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Credits</label>
                       <input required type="number" value={newSub.credits} onChange={e => setNewSub({...newSub, credits: parseInt(e.target.value)})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Subject Title</label>
                    <input required value={newSub.name} onChange={e => setNewSub({...newSub, name: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold" placeholder="e.g. Advanced Network Security" />
                 </div>
                 <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Classification</label>
                    <select value={newSub.type} onChange={e => setNewSub({...newSub, type: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none">
                       <option>CORE</option><option>ELECTIVE</option><option>HUMANITY</option><option>OPEN_ELECTIVE</option>
                    </select>
                 </div>
                 <Button type="submit" className="w-full py-5 text-md rounded-2xl bg-slate-900 mt-4 shadow-xl">Commit Subject to ERP</Button>
              </div>
           </form>
        </div>
      )}
    </div>
  );
};

export default CourseManagement;