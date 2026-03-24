
import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle, Clock, AlertCircle, ExternalLink, Award, Calendar } from 'lucide-react';
import { Button } from '../../components/Button';
import { DataService } from '../../services/dataService';

interface Assignment {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  status: 'PENDING' | 'SUBMITTED' | 'GRADED' | 'OVERDUE' | 'ACTIVE';
  score?: string;
  faculty: string;
}

const Assignments: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'PENDING' | 'SUBMITTED'>('ALL');
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    const data = await DataService.getAssignments();
    setAssignments(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('umu_data_update', loadData);
    return () => window.removeEventListener('umu_data_update', loadData);
  }, []);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'PENDING':
      case 'ACTIVE': 
        return {
          style: 'bg-orange-50 text-orange-600 border-orange-100',
          icon: <Clock size={24} />,
          badge: 'Awaiting Action'
        };
      case 'SUBMITTED': 
        return {
          style: 'bg-blue-50 text-blue-600 border-blue-100',
          icon: <CheckCircle size={24} />,
          badge: 'Submitted'
        };
      case 'GRADED': 
        return {
          style: 'bg-emerald-50 text-emerald-600 border-emerald-100',
          icon: <Award size={24} />,
          badge: 'Evaluated'
        };
      case 'OVERDUE': 
        return {
          style: 'bg-red-50 text-red-600 border-red-100',
          icon: <AlertCircle size={24} />,
          badge: 'Missed Deadline'
        };
      default: 
        return {
          style: 'bg-slate-50 text-slate-400',
          icon: <FileText size={24} />,
          badge: 'Unknown'
        };
    }
  };

  const filtered = assignments.filter(a => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'PENDING') return a.status === 'PENDING' || a.status === 'OVERDUE' || a.status === 'ACTIVE';
    return a.status === 'SUBMITTED' || a.status === 'GRADED';
  });

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Academic Assignments</h1>
          <p className="text-slate-500 font-medium">Track and submit your academic tasks in real-time.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
           {['ALL', 'PENDING', 'SUBMITTED'].map(filter => (
             <button
              key={filter}
              onClick={() => setActiveFilter(filter as any)}
              className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeFilter === filter ? 'bg-brand-600 text-white shadow-glow' : 'text-slate-500 hover:text-brand-600'}`}
             >
               {filter}
             </button>
           ))}
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs animate-pulse">Syncing with University Core...</div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((item) => {
            const config = getStatusConfig(item.status);
            return (
              <div key={item.id} className="bg-white rounded-[32px] border border-slate-200 shadow-sm p-8 hover:border-brand-300 transition-all group overflow-hidden relative">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                  <div className="flex items-start space-x-6">
                    <div className={`p-4 rounded-2xl ${config.style} border transition-all group-hover:scale-110 shadow-sm flex items-center justify-center`}>
                       {config.icon}
                    </div>
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight">{item.title}</h3>
                        <span className={`px-2.5 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest border ${config.style}`}>
                          {config.badge}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">{item.subject} • Dispatched by {item.faculty}</p>
                      <div className="flex items-center text-[10px] font-black text-slate-400 mt-3 uppercase">
                        <Calendar size={14} className={`mr-1.5 ${item.status === 'OVERDUE' ? 'text-red-500' : 'text-slate-400'}`} />
                        Deadline: <span className={item.status === 'OVERDUE' ? 'text-red-600 ml-1' : 'ml-1'}>{item.deadline}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                     {item.score && (
                       <div className="text-right px-8 border-r border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Score</p>
                          <p className="text-2xl font-black text-brand-600">{item.score}</p>
                       </div>
                     )}
                     <div className="flex space-x-3">
                        {(item.status === 'PENDING' || item.status === 'OVERDUE' || item.status === 'ACTIVE') ? (
                          <Button size="md" className="px-10 py-4 shadow-xl">
                            <Upload size={16} className="mr-2" /> Upload Solution
                          </Button>
                        ) : (
                          <button className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-brand-600 transition-colors">
                            View Submission <ExternalLink size={14} className="ml-1" />
                          </button>
                        )}
                     </div>
                  </div>
                </div>
                {/* Background design for specific statuses */}
                {item.status === 'OVERDUE' && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-[40px] rounded-full -mr-16 -mt-16 pointer-events-none"></div>
                )}
                {item.status === 'GRADED' && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[40px] rounded-full -mr-16 -mt-16 pointer-events-none"></div>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-20 text-center bg-slate-50 rounded-[40px] border-4 border-dashed border-slate-200">
               <FileText size={48} className="mx-auto text-slate-300 mb-6" />
               <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No assignments found in this category.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Assignments;
