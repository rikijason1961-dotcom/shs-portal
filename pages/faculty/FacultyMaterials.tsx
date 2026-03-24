import React, { useState, useEffect } from 'react';
import { Upload, FileText, Video, BookMarked, Trash2, Search, Plus, Filter, HardDrive, Share2, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';

const FacultyMaterials: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [materials, setMaterials] = useState<any[]>([]);
  const [formData, setFormData] = useState({ title: '', subject: 'Data Structures', type: 'PDF', size: '2.5 MB' });

  const loadData = async () => {
    const data = await DataService.getMaterials();
    setMaterials(data);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('umu_data_update', loadData);
    return () => window.removeEventListener('umu_data_update', loadData);
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await DataService.uploadMaterial(formData);
    setIsLoading(false);
    setIsSuccess(true);
    setTimeout(() => {
        setIsSuccess(false);
        setIsUploading(false);
        setFormData({ title: '', subject: 'Data Structures', type: 'PDF', size: '2.5 MB' });
        loadData();
    }, 2000);
  };

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Academic Resources</h1>
          <p className="text-slate-500 font-medium">Manage and share study materials with your classes in real-time.</p>
        </div>
        <Button onClick={() => setIsUploading(!isUploading)} className="bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20 px-10">
           {isUploading ? 'View Library' : <> <Plus size={18} className="mr-2" /> New Resource </>}
        </Button>
      </div>

      {isUploading ? (
        <div className="bg-white rounded-[48px] border border-slate-200 shadow-premium p-12 max-w-3xl mx-auto animate-slide-up">
           {isSuccess ? (
             <div className="py-10 text-center animate-fade-in">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Resource Dispatched!</h3>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Successfully synced with Student Portal.</p>
             </div>
           ) : (
             <form onSubmit={handleUpload}>
                <div className="flex items-center space-x-4 mb-10">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-inner">
                        <Upload size={24} />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tight">Dispatch New Content</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Store in Institutional Repository</p>
                    </div>
                </div>
                
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Resource Title</label>
                        <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Unit 4 - Algorithm Complexity Notes" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/10 font-bold transition-all shadow-sm" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Academic Subject</label>
                            <select value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:bg-white font-bold cursor-pointer">
                                <option>Data Structures</option>
                                <option>DBMS</option>
                                <option>Software Eng.</option>
                                <option>General</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Media Type</label>
                            <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:bg-white font-bold cursor-pointer">
                                <option value="PDF">Document (PDF)</option>
                                <option value="VIDEO">Stream (MP4)</option>
                                <option value="PPT">Presentation (PPT)</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="bg-blue-50/50 p-6 rounded-[32px] border border-blue-100 flex items-start space-x-4">
                        <div className="text-blue-600 mt-1"><CheckCircle2 size={18} /></div>
                        <p className="text-[10px] font-bold text-blue-900 leading-relaxed uppercase">By uploading, you acknowledge this content is verified and belongs to UMU intellectual property.</p>
                    </div>

                    <div className="pt-6">
                        <Button type="submit" isLoading={isLoading} className="w-full py-5 text-md rounded-2xl shadow-xl bg-indigo-600">Sync with Student Portal</Button>
                    </div>
                </div>
             </form>
           )}
        </div>
      ) : (
        <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                {[
                    { label: 'Cloud Storage', val: '4.2 GB', icon: HardDrive, color: 'text-indigo-600 bg-indigo-50' },
                    { label: 'Live Files', val: materials.length, icon: FileText, color: 'text-brand-600 bg-brand-50' },
                    { label: 'Video Streams', val: materials.filter(m => m.type === 'VIDEO').length, icon: Video, color: 'text-emerald-600 bg-emerald-50' },
                    { label: 'Global Reach', val: '1.2k', icon: Share2, color: 'text-orange-600 bg-orange-50' }
                ].map((s, i) => (
                    <div key={i} className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm flex items-center group hover:border-indigo-400 transition-all">
                        <div className={`p-3 rounded-2xl mr-5 ${s.color} transition-transform group-hover:scale-110 shadow-sm`}><s.icon size={24} /></div>
                        <div>
                            <p className="text-2xl font-black text-slate-900">{s.val}</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
                <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                    <h3 className="font-black text-slate-900 uppercase tracking-[0.2em] text-sm">Managed Repository</h3>
                    <div className="flex space-x-4">
                        <div className="relative">
                            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input type="text" placeholder="Search archives..." className="pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase outline-none focus:ring-4 focus:ring-indigo-500/5 w-64 shadow-sm" />
                        </div>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-white border-b border-slate-50">
                                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Resource Identity</th>
                                <th className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Classification</th>
                                <th className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Access Logs</th>
                                <th className="px-10 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Sync Date</th>
                                <th className="px-10 py-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {materials.map((m) => (
                                <tr key={m.id} className="hover:bg-indigo-50/20 transition-all group">
                                    <td className="px-10 py-7">
                                        <div className="flex items-center space-x-4">
                                            <div className="p-3 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                                                {m.type === 'VIDEO' ? <Video size={20} /> : <FileText size={20} />}
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-900 text-sm leading-tight tracking-tight">{m.title}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase mt-1.5">{m.type} • {m.size}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7 text-center">
                                        <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-xl text-[9px] font-black uppercase tracking-widest">{m.subject}</span>
                                    </td>
                                    <td className="px-10 py-7 text-center">
                                        <div className="flex items-center justify-center space-x-1.5">
                                            <span className="font-black text-slate-800">{m.downloads || '0'}</span>
                                            <span className="text-[8px] font-black text-slate-400 uppercase">Hits</span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7 text-center text-xs font-bold text-slate-500">{m.date}</td>
                                    <td className="px-10 py-7 text-right">
                                        <button className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-white rounded-xl transition-all"><Trash2 size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
      )}
    </div>
  );
};

export default FacultyMaterials;