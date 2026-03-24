import React, { useState, useEffect } from 'react';
import { Megaphone, Send, Clock, Users, ShieldCheck, Trash2, Edit3, Plus, BellRing, Target, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';
import { UserRole } from '../../types';

const NoticeControl: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [target, setTarget] = useState<'ALL' | 'STUDENT' | 'FACULTY'>('ALL');
  const [priority, setPriority] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);
  const [history, setHistory] = useState<any[]>([]);

  const loadNotices = async () => {
    // Admin sees all notices for management
    const all = await DataService.getNotices(UserRole.ADMIN);
    const superAll = await DataService.getNotices(UserRole.SUPER_ADMIN);
    // Combine for comprehensive view and remove duplicates
    const combined = [...all, ...superAll];
    const unique = Array.from(new Map(combined.map(item => [item.id, item])).values());
    setHistory(unique.sort((a, b) => b.id.localeCompare(a.id)));
  };

  useEffect(() => {
    loadNotices();
    window.addEventListener('umu_data_update', loadNotices);
    return () => window.removeEventListener('umu_data_update', loadNotices);
  }, []);

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    
    setIsBroadcasting(true);
    
    // Map string target to actual roles
    let targetRoles: UserRole[] = [];
    if (target === 'ALL') {
        targetRoles = [UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN, UserRole.SUPER_ADMIN];
    } else if (target === 'STUDENT') {
        targetRoles = [UserRole.STUDENT];
    } else {
        targetRoles = [UserRole.FACULTY];
    }

    try {
        await DataService.addNotice({
            title,
            content,
            priority,
            targetRoles
        });
        
        setBroadcastSuccess(true);
        setTitle('');
        setContent('');
        setTimeout(() => {
            setBroadcastSuccess(false);
            loadNotices();
        }, 2000);
    } catch (err) {
        console.error(err);
    } finally {
        setIsBroadcasting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Retract this announcement from all university portals?')) {
        await DataService.deleteNotice(id);
    }
  };

  return (
    <div className="p-8 animate-fade-in max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Announcement Center</h1>
          <p className="text-slate-500 font-medium">Broadcast global updates and university notifications.</p>
        </div>
        <div className="flex items-center space-x-2 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-5 py-2.5 rounded-xl border border-slate-200">
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-1"></div>
           Gateway Sync Ready
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
         {/* Dispatch Desk */}
         <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-10 relative overflow-hidden">
               <div className="relative z-10">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8 flex items-center">
                     <Megaphone size={18} className="mr-2 text-brand-600" /> Dispatch New Notice
                  </h3>
                  
                  {broadcastSuccess && (
                     <div className="mb-8 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center space-x-3 text-emerald-600 text-[10px] font-black uppercase animate-fade-in">
                        <CheckCircle2 size={16} />
                        <span>Broadcast Successfully Delivered</span>
                     </div>
                  )}

                  <form onSubmit={handleBroadcast} className="space-y-6">
                     <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Notice Headline</label>
                        <input 
                         required
                         type="text" 
                         value={title}
                         onChange={(e) => setTitle(e.target.value)}
                         placeholder="Enter descriptive title..."
                         className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 font-bold transition-all"
                        />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Target</label>
                           <select value={target} onChange={e => setTarget(e.target.value as any)} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none cursor-pointer">
                              <option value="ALL">All Users</option>
                              <option value="STUDENT">Students Only</option>
                              <option value="FACULTY">Faculty Only</option>
                           </select>
                        </div>
                        <div>
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Priority</label>
                           <select value={priority} onChange={e => setPriority(e.target.value as any)} className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none cursor-pointer">
                              <option value="LOW">Low</option>
                              <option value="MEDIUM">Medium</option>
                              <option value="HIGH">Critical</option>
                           </select>
                        </div>
                     </div>
                     <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Full Content</label>
                        <textarea 
                         required
                         rows={5}
                         value={content}
                         onChange={(e) => setContent(e.target.value)}
                         placeholder="Type your announcement detail..."
                         className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 font-medium transition-all shadow-inner"
                        ></textarea>
                     </div>
                     <div className="pt-2">
                        <Button 
                          type="submit" 
                          isLoading={isBroadcasting} 
                          className="w-full py-5 text-md shadow-brand-500/20 rounded-2xl"
                        >
                           <Send size={18} className="mr-3" /> Broadcast Now
                        </Button>
                     </div>
                  </form>
               </div>
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
            </div>
            
            <div className="p-8 bg-blue-50/50 rounded-[40px] border border-blue-100 flex items-start space-x-4">
               <AlertCircle size={20} className="text-brand-600 mt-1 shrink-0" />
               <p className="text-[10px] font-bold text-brand-900 leading-relaxed uppercase">Published notices are visible to students and staff on their respective dashboards instantly upon successful sync.</p>
            </div>
         </div>

         {/* Published History */}
         <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-10 h-full flex flex-col">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Global Broadcast Stream</h3>
                  <div className="px-3 py-1 bg-slate-100 rounded-lg text-[9px] font-black text-slate-400 uppercase tracking-widest">{history.length} ACTIVE</div>
               </div>
               
               <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                  {history.map((notice) => (
                     <div key={notice.id} className="p-6 bg-slate-50 border border-slate-100 rounded-[32px] hover:border-slate-900 transition-all group relative overflow-hidden">
                        <div className="flex items-start justify-between mb-4 relative z-10">
                           <div className="flex items-center space-x-3">
                              <span className={`px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border ${notice.priority === 'HIGH' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-brand-50 text-brand-600 border-brand-100'}`}>
                                 {notice.priority}
                              </span>
                              <span className="flex items-center text-[8px] font-black text-slate-400 uppercase tracking-widest">
                                 <Target size={12} className="mr-1" /> {notice.targetRoles.includes(UserRole.STUDENT) ? 'Public' : 'Internal'}
                              </span>
                           </div>
                           <span className="text-[9px] font-bold text-slate-400">{notice.date}</span>
                        </div>
                        <h4 className="text-lg font-black text-slate-900 leading-tight mb-6 relative z-10">{notice.title}</h4>
                        <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity relative z-10">
                           <button className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-white rounded-xl transition-all shadow-sm"><Edit3 size={16} /></button>
                           <button onClick={() => handleDelete(notice.id)} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-white rounded-xl transition-all shadow-sm"><Trash2 size={16} /></button>
                        </div>
                        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 blur-[40px] rounded-full -mr-12 -mt-12 group-hover:bg-brand-500/10 transition-colors"></div>
                     </div>
                  ))}
                  {history.length === 0 && (
                    <div className="py-20 text-center border-4 border-dashed border-slate-50 rounded-[40px]">
                       <Megaphone size={40} className="mx-auto text-slate-200 mb-4" />
                       <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No active broadcasts</p>
                    </div>
                  )}
               </div>
               <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Transaction Registry v4.8 • Logs Verified</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default NoticeControl;