
import React, { useState } from 'react';
import { Megaphone, Send, Clock, Users, ShieldCheck, Trash2, Edit3, Plus, BellRing, Target, Layers, ChevronDown } from 'lucide-react';
import { Button } from '../../components/Button';

const FacultyNotices: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [targetBatch, setTargetBatch] = useState('VI-A');

  const history = [
    { id: 1, title: 'Submission Link for DBMS Project', target: 'VI-B', date: 'Today, 09:12 AM', priority: 'HIGH' },
    { id: 2, title: 'Extra Class: Graph Algorithms', target: 'VI-A', date: 'Yesterday', priority: 'MEDIUM' },
    { id: 3, title: 'Reference Material for Unit 3', target: 'IV-C', date: 'Oct 18, 2024', priority: 'LOW' },
  ];

  return (
    <div className="p-6 animate-fade-in max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">Faculty Dispatch Desk</h1>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">Communicate updates to assigned batches.</p>
        </div>
        <div className="flex items-center space-x-2 text-[9px] font-black text-brand-600 uppercase tracking-widest bg-brand-50 px-4 py-1.5 rounded-lg border border-brand-100">
           <div className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse mr-1.5"></div>
           Broadcast Ready
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
         {/* Creator - Compacted */}
         <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 sticky top-6">
               <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-8 flex items-center">
                  <Megaphone size={16} className="mr-2 text-brand-600" /> Compose Broadcast
               </h3>
               <div className="space-y-5">
                  <div>
                     <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Target Batch Selection</label>
                     <div className="grid grid-cols-3 gap-2">
                        {['VI-A', 'VI-B', 'IV-C'].map(b => (
                           <button 
                            key={b}
                            onClick={() => setTargetBatch(b)}
                            className={`py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border ${targetBatch === b ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300'}`}
                           >
                             {b}
                           </button>
                        ))}
                     </div>
                  </div>
                  <div>
                     <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Notice Headline</label>
                     <input 
                      type="text" 
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Title of dispatch..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-4 focus:ring-brand-500/5 font-bold text-xs transition-all"
                     />
                  </div>
                  <div>
                     <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Announcement Body</label>
                     <textarea 
                      rows={4}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Detailed content for students..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white font-medium text-xs transition-all"
                     ></textarea>
                  </div>
                  <div className="pt-2">
                     <Button className="w-full h-12 text-[10px] rounded-xl shadow-lg bg-brand-600">
                        <Send size={14} className="mr-2" /> PUSH ANNOUNCEMENT
                     </Button>
                  </div>
               </div>
            </div>
         </div>

         {/* History - Data Dense */}
         <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm h-full flex flex-col overflow-hidden">
               <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Sent History</h3>
                  <div className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[8px] font-black text-slate-400 uppercase tracking-widest">{history.length} RECORDS</div>
               </div>
               <div className="flex-1 space-y-3 p-5 overflow-y-auto">
                  {history.map((h) => (
                     <div key={h.id} className="p-5 bg-white border border-slate-100 rounded-2xl hover:border-brand-500 transition-all group relative overflow-hidden shadow-sm">
                        <div className="flex items-start justify-between mb-3 relative z-10">
                           <div className="flex items-center space-x-2">
                              <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${h.priority === 'HIGH' ? 'bg-red-50 text-red-600' : 'bg-brand-50 text-brand-600'}`}>
                                 {h.priority}
                              </span>
                              <span className="flex items-center text-[8px] font-black text-slate-400 uppercase tracking-widest">
                                 <Target size={12} className="mr-1" /> Batch: {h.target}
                              </span>
                           </div>
                           <span className="text-[9px] font-bold text-slate-400">{h.date}</span>
                        </div>
                        <h4 className="text-sm font-black text-slate-900 leading-tight mb-4 relative z-10">{h.title}</h4>
                        <div className="flex items-center space-x-2 relative z-10 pt-3 border-t border-slate-50">
                           <button className="text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-brand-600">View Detail</button>
                           <span className="text-slate-200">/</span>
                           <button className="text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-red-500">Retract</button>
                        </div>
                     </div>
                  ))}
               </div>
               <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                  <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">System generated communication log</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default FacultyNotices;
