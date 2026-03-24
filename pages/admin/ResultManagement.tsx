import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle2, Trash2, Search, Plus, GraduationCap, X, Send, AlertCircle, FileCheck } from 'lucide-react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';

const ResultManagement: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    program: 'B.Tech CSE',
    semester: 'I',
    uploadedBy: 'University Admin'
  });

  const loadData = async () => {
    const data = await DataService.getResults();
    setResults(data);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('umu_data_update', loadData);
    return () => window.removeEventListener('umu_data_update', loadData);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await DataService.uploadResult(formData);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setIsModalOpen(false);
        setFormData({ title: '', program: 'B.Tech CSE', semester: 'I', uploadedBy: 'University Admin' });
        loadData();
      }, 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to remove this result record?')) {
      await DataService.deleteResult(id);
    }
  };

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Academic Results Master</h1>
          <p className="text-slate-500 font-medium">Publish and manage official marksheet data to the student portals.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="bg-slate-900 hover:bg-slate-800 shadow-xl px-10">
          <Upload size={18} className="mr-2" /> Upload Final Result
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm flex items-center group hover:border-slate-900 transition-all">
          <div className="w-14 h-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mr-6 group-hover:bg-slate-900 group-hover:text-white transition-all">
            <FileText size={28} />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900">{results.length}</p>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Active Result Sets</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm flex items-center group hover:border-brand-600 transition-all">
          <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-400 flex items-center justify-center mr-6 group-hover:bg-brand-600 group-hover:text-white transition-all">
            <GraduationCap size={28} />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900">42</p>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Programs Covered</p>
          </div>
        </div>
        <div className="bg-emerald-600 p-8 rounded-[40px] shadow-2xl text-white relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-8">System Status</p>
            <h3 className="text-2xl font-black mb-1">Real-time Sync Active</h3>
            <p className="text-xs font-bold text-emerald-200">Broadcasts instant to student dashboards</p>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/30">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Published Results Archive</h3>
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search result records..." className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-slate-900/5 shadow-sm" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white">
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Result Title</th>
                <th className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Program</th>
                <th className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Semester</th>
                <th className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Upload Date</th>
                <th className="px-10 py-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {results.map((res) => (
                <tr key={res.id} className="hover:bg-slate-50 transition-all group">
                  <td className="px-10 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-all">
                        <FileText size={20} />
                      </div>
                      <span className="font-black text-slate-900 text-sm">{res.title}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-center">
                    <span className="px-4 py-1.5 bg-brand-50 text-brand-600 rounded-xl text-[9px] font-black uppercase tracking-widest border border-brand-100">{res.program}</span>
                  </td>
                  <td className="px-10 py-6 text-center">
                    <span className="font-black text-slate-700">SEM {res.semester}</span>
                  </td>
                  <td className="px-10 py-6 text-center text-xs font-bold text-slate-400">{res.date}</td>
                  <td className="px-10 py-6 text-right">
                    <button onClick={() => handleDelete(res.id)} className="p-2 text-slate-300 hover:text-red-500 transition-all">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {results.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs">No official results uploaded yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => !isLoading && setIsModalOpen(false)} />
          <div className="relative bg-white w-full max-w-xl rounded-[48px] shadow-2xl overflow-hidden animate-slide-up border border-slate-100 my-auto">
            {isSuccess ? (
              <div className="p-20 text-center">
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[36px] flex items-center justify-center mx-auto mb-10 shadow-lg animate-bounce">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Result Published!</h2>
                <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed uppercase text-xs tracking-widest">
                  Successfully synced with Student & Faculty portals.
                </p>
              </div>
            ) : (
              <>
                <div className="p-10 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Upload Result Data</h3>
                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Official Marksheet Publication</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="p-3 text-slate-400 hover:bg-white hover:text-slate-900 rounded-2xl shadow-sm transition-all">
                    <X size={24} />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-10 space-y-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Result Title</label>
                    <input required type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white outline-none font-bold" placeholder="e.g. ODD Semester Final Result 2024" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Program</label>
                      <select value={formData.program} onChange={(e) => setFormData({...formData, program: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none">
                        <option>B.Tech CSE</option>
                        <option>BBA</option>
                        <option>MCA</option>
                        <option>B.Sc Agriculture</option>
                        <option>LLB</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Semester</label>
                      <select value={formData.semester} onChange={(e) => setFormData({...formData, semester: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none">
                        <option>I</option>
                        <option>II</option>
                        <option>III</option>
                        <option>IV</option>
                        <option>V</option>
                        <option>VI</option>
                        <option>VII</option>
                        <option>VIII</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Document (Marksheet PDF)</label>
                    <div className="border-4 border-dashed border-slate-100 rounded-[32px] p-12 text-center bg-slate-50 group hover:border-brand-500 hover:bg-white transition-all cursor-pointer relative">
                      <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-300 group-hover:text-brand-600 transition-all">
                        <Upload size={28} />
                      </div>
                      <p className="text-xs font-black text-slate-800">Attach Official Records</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">PDF / XLSX (Max 10MB)</p>
                      <input type="file" required className="absolute inset-0 opacity-0 cursor-pointer" />
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-start space-x-4">
                    <AlertCircle size={20} className="text-brand-600 mt-1" />
                    <p className="text-[10px] font-bold text-brand-900 leading-relaxed uppercase">Result publication is immutable once synced. Ensure accuracy before broadcasting to students.</p>
                  </div>

                  <Button type="submit" isLoading={isLoading} className="w-full py-5 text-md rounded-2xl shadow-xl bg-slate-900">
                    <Send size={18} className="mr-2" /> Broadcast Results
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultManagement;