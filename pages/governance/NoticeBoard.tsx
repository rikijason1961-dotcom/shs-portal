import React, { useState, useEffect } from 'react';
import { Megaphone, Search, Filter, Calendar, ChevronRight, Pin, FileText, X, ChevronDown } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { useAuth } from '../../context/AuthContext';
import { Notice } from '../../types';

const NoticeBoard: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  const fetchNotices = async () => {
    if (user) {
      setIsLoading(true);
      const fetched = await DataService.getNotices(user.role);
      setNotices(fetched);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
    window.addEventListener('umu_data_update', fetchNotices);
    return () => window.removeEventListener('umu_data_update', fetchNotices);
  }, [user]);

  const filtered = notices.filter(n => n.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="p-8 animate-fade-in max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Digital Notice Board</h1>
          <p className="text-slate-500 font-medium">Official announcements and university circulars.</p>
        </div>
        <div className="flex items-center space-x-3">
           <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search announcements..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-brand-500/5 focus:border-brand-500 w-64 lg:w-80" 
              />
           </div>
           <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-slate-900 shadow-sm transition-colors">
              <Filter size={20} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {isLoading ? (
          <div className="py-20 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mx-auto mb-4"></div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Synchronizing Broadcasts...</p>
          </div>
        ) : filtered.length > 0 ? (
          filtered.map((n) => (
            <div 
              key={n.id} 
              onClick={() => setSelectedNotice(n)}
              className="bg-white rounded-[32px] border border-slate-200 p-8 shadow-sm hover:border-brand-400 transition-all group cursor-pointer relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                  <div className="flex items-start space-x-6">
                      <div className={`p-4 rounded-2xl flex items-center justify-center transition-colors ${n.priority === 'HIGH' ? 'bg-red-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                          {n.priority === 'HIGH' ? <Pin size={24} /> : <Megaphone size={24} />}
                      </div>
                      <div>
                          <div className="flex items-center space-x-3 mb-2">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Official Notice</span>
                              <span className={`px-2.5 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-[0.2em] ${n.priority === 'HIGH' ? 'bg-red-50 text-red-500 border border-red-100' : 'bg-brand-50 text-brand-600 border border-brand-100'}`}>{n.priority}</span>
                          </div>
                          <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-brand-600 transition-colors">{n.title}</h3>
                          <div className="flex items-center text-xs font-bold text-slate-400 mt-3">
                              <Calendar size={14} className="mr-2" /> Published on {n.date}
                          </div>
                      </div>
                  </div>
                  <div className="flex items-center space-x-4 ml-auto md:ml-0">
                      <button className="flex items-center px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-600 hover:text-white transition-all">
                          <FileText size={14} className="mr-2" /> Read Full
                      </button>
                      <ChevronRight size={20} className="text-slate-200 group-hover:text-brand-400 transition-colors" />
                  </div>
              </div>
              {/* Background pattern for urgent notices */}
              {n.priority === 'HIGH' && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-[60px] rounded-full -mr-16 -mt-16"></div>
              )}
            </div>
          ))
        ) : (
          <div className="py-20 text-center border-4 border-dashed border-slate-100 rounded-[40px]">
            <Megaphone size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No matching announcements found</p>
          </div>
        )}
      </div>

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="fixed inset-0" onClick={() => setSelectedNotice(null)} />
          <div className="relative bg-white rounded-[32px] shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 my-auto">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-xl ${selectedNotice.priority === 'HIGH' ? 'bg-red-100 text-red-600' : 'bg-brand-100 text-brand-600'}`}>
                  <Megaphone size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Official Broadcast • {selectedNotice.date}</p>
                  <h2 className="text-xl font-black text-slate-900 tracking-tight">{selectedNotice.title}</h2>
                </div>
              </div>
              <button 
                onClick={() => setSelectedNotice(null)}
                className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-slate-900 transition-all shadow-sm"
              >
                <ChevronDown size={24} className="rotate-180" />
              </button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 font-medium leading-relaxed whitespace-pre-wrap">
                  {selectedNotice.content}
                </p>
              </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest">Priority: {selectedNotice.priority}</span>
                <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest">Target: {selectedNotice.targetRoles.length === 4 ? 'All' : selectedNotice.targetRoles.join(', ')}</span>
              </div>
              <button 
                onClick={() => setSelectedNotice(null)}
                className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="mt-12 text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">End of announcements for academic session 2024</p>
      </div>
    </div>
  );
};

export default NoticeBoard;