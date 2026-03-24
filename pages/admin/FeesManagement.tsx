import React, { useState, useEffect } from 'react';
import { DollarSign, PieChart, TrendingUp, ArrowUpRight, ArrowDownRight, CreditCard, Search, Download, Calendar, BellRing, CheckCircle, AlertCircle, Award, X, Save, ShieldCheck, RefreshCw, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DataService } from '../../services/dataService';

const FeesManagement: React.FC = () => {
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [isReconciling, setIsReconciling] = useState(false);
  const [reconcileSuccess, setReconcileSuccess] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [feesConfig, setFeesConfig] = useState(DataService.getFeesConfig());

  useEffect(() => {
    const update = () => setFeesConfig(DataService.getFeesConfig());
    window.addEventListener('umu_fees_update', update);
    return () => window.removeEventListener('umu_fees_update', update);
  }, []);

  const handleFeeUpdate = (id: string, value: string) => {
    const updated = feesConfig.map((f: any) => f.id === id ? { ...f, amount: parseInt(value) || 0 } : f);
    setFeesConfig(updated);
  };

  const saveFeeConfig = async () => {
    await DataService.updateFeesConfig(feesConfig);
    setIsConfigModalOpen(false);
  };

  const handleReconcile = async () => {
    setIsReconciling(true);
    await new Promise(r => setTimeout(r, 2500));
    setIsReconciling(false);
    setReconcileSuccess(true);
    setTimeout(() => setReconcileSuccess(false), 3000);
  };

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    await new Promise(r => setTimeout(r, 2000));
    setIsGeneratingReport(false);
    setReportSuccess(true);
  };

  const handleDownloadReport = async () => {
    setIsDownloading(true);
    
    // Simulate real file generation delay
    await new Promise(r => setTimeout(r, 1500));

    // Create a mock CSV/PDF content
    const reportContent = `USHA MARTIN UNIVERSITY - FINANCIAL AUDIT REPORT\n` +
                          `Generated on: ${new Date().toLocaleString()}\n` +
                          `Session: ODD 2024-25\n` +
                          `-------------------------------------------\n` +
                          `Total Expected: ₹4.8 Cr\n` +
                          `Total Collected: ₹3.92 Cr\n` +
                          `Realization Rate: 81.6%\n` +
                          `-------------------------------------------\n` +
                          `This is an automated institutional record.`;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `UMU_Finance_Report_${Date.now()}.pdf`); // Mock as PDF for UI
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    setIsDownloading(false);
    setReportSuccess(false); // Reset after download
  };

  const collectionStats = [
    { label: 'Total Expected', val: '₹4.8 Cr', sub: 'Academic 24-25', icon: PieChart, color: 'text-slate-900 bg-slate-50' },
    { label: 'Total Collected', val: '₹3.92 Cr', sub: '81.6% realized', icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Pending Dues', val: '₹88.4 L', sub: '142 students flagged', icon: AlertCircle, color: 'text-orange-600 bg-orange-50' },
    { label: 'Scholarships', val: '₹24.5 L', sub: 'University funded', icon: Award, color: 'text-indigo-600 bg-indigo-50' }
  ];

  const recentTransactions = [
    { id: 'TX-9901', student: 'Aarav Gupta', amt: '₹45,000', type: 'Tuition', mode: 'HDFC UPI', status: 'SUCCESS' },
    { id: 'TX-9902', student: 'Ishita Roy', amt: '₹12,500', type: 'Transport', mode: 'SBI Net', status: 'SUCCESS' },
    { id: 'TX-9903', student: 'Sneha Rao', amt: '₹2,500', type: 'Exams', mode: 'ICICI Card', status: 'SUCCESS' },
    { id: 'TX-9904', student: 'Rahul Varma', amt: '₹45,000', type: 'Tuition', mode: 'Axis Bank', status: 'PENDING' },
  ];

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Financial Oversight</h1>
          <p className="text-slate-500 font-medium">Fee collection, revenue tracking, and financial governance.</p>
        </div>
        <div className="flex items-center space-x-3">
           <button 
            onClick={() => setIsConfigModalOpen(true)}
            className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm hover:bg-slate-50 transition-all"
           >
              Config Fee Structure
           </button>
           <Button 
            onClick={handleGenerateReport}
            isLoading={isGeneratingReport}
            className={`px-10 py-3 shadow-xl transition-all ${reportSuccess ? 'bg-emerald-600' : 'bg-slate-900'}`}
           >
              {reportSuccess ? <><CheckCircle size={16} className="mr-2" /> Report Ready</> : 'Generate Report'}
           </Button>
        </div>
      </div>

      {reportSuccess && (
        <div className="mb-10 p-6 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-center justify-between animate-fade-in">
           <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center shadow-lg">
                {isDownloading ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
              </div>
              <div>
                 <p className="text-xs font-black text-emerald-900 uppercase">Audit Report Compiled</p>
                 <p className="text-[10px] font-bold text-emerald-600 uppercase">Session ODD-24_Full_ledger.pdf (4.2 MB)</p>
              </div>
           </div>
           <button 
            onClick={handleDownloadReport}
            disabled={isDownloading}
            className="px-6 py-2 bg-white text-emerald-600 border border-emerald-100 rounded-xl text-[10px] font-black uppercase hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-50"
           >
              {isDownloading ? 'Downloading...' : 'Download Now'}
           </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
         {collectionStats.map((s, i) => (
           <div key={i} className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-6">
                 <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center shadow-sm`}><s.icon size={24} /></div>
                 <div className="flex items-center text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                    <ArrowUpRight size={14} className="mr-0.5" /> 12%
                 </div>
              </div>
              <div>
                 <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{s.val}</h4>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</p>
                 <p className="text-[10px] font-bold text-slate-400 mt-2">{s.sub}</p>
              </div>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden flex flex-col">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
               <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Live Transaction Stream</h3>
               <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Search ID or student..." className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase outline-none focus:ring-4 focus:ring-slate-900/5 w-64" />
               </div>
            </div>
            <div className="flex-1 overflow-x-auto">
               <table className="w-full">
                  <thead>
                     <tr className="bg-white">
                        <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Identity</th>
                        <th className="px-8 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                        <th className="px-8 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                        <th className="px-8 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                        <th className="px-8 py-5"></th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                     {recentTransactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                           <td className="px-8 py-5">
                              <p className="text-sm font-black text-slate-900 leading-none">{tx.student}</p>
                              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{tx.id}</p>
                           </td>
                           <td className="px-8 py-5 text-center">
                              <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[8px] font-black uppercase tracking-widest">{tx.type}</span>
                           </td>
                           <td className="px-8 py-5 text-center text-sm font-black text-slate-900">{tx.amt}</td>
                           <td className="px-8 py-5 text-center">
                              <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border ${tx.status === 'SUCCESS' ? 'text-emerald-500 bg-emerald-50 border-emerald-100' : 'text-orange-500 bg-orange-50 border-orange-100'}`}>
                                 {tx.status}
                              </span>
                           </td>
                           <td className="px-8 py-5 text-right">
                              <button className="p-2 text-slate-300 hover:text-slate-900 transition-colors"><Download size={16} /></button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>

         <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden">
               <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Bank Settlement Hub</h3>
                     {reconcileSuccess && <div className="text-[8px] font-black text-emerald-400 uppercase tracking-widest animate-pulse flex items-center"><CheckCircle2 size={10} className="mr-1" /> Reconciled</div>}
                  </div>
                  <div className="space-y-6">
                     <div className="flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center space-x-4">
                           <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-brand-400 shadow-inner group-hover:scale-110 transition-transform"><CreditCard size={20} /></div>
                           <div>
                              <p className="text-xs font-black">HDFC - Main Pool</p>
                              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Pending Audit</p>
                           </div>
                        </div>
                        <p className="text-sm font-black text-brand-400">₹4.2 L</p>
                     </div>
                     <div className="flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center space-x-4">
                           <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-emerald-400 shadow-inner group-hover:scale-110 transition-transform"><CreditCard size={20} /></div>
                           <div>
                              <p className="text-xs font-black">SBI - Admissions</p>
                              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Settled</p>
                           </div>
                        </div>
                        <p className="text-sm font-black text-emerald-400">₹1.8 L</p>
                     </div>
                  </div>
                  <Button 
                    onClick={handleReconcile}
                    isLoading={isReconciling}
                    className="w-full mt-10 py-5 bg-brand-600 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-brand-700 active:scale-95 transition-all"
                  >
                     {isReconciling ? 'SYNCING BANKS...' : <><RefreshCw size={14} className="mr-2" /> Reconcile Accounts</>}
                  </Button>
               </div>
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 blur-[100px] rounded-full -mr-20 -mt-20"></div>
            </div>

            <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-8">
               <h3 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest">Active Overdue Flags</h3>
               <div className="space-y-4">
                  {[
                    { date: 'Nov 30', label: 'Mid-Sem Exam Fees', count: 142, color: 'bg-red-500' },
                    { date: 'Dec 15', label: 'Semester Final Installment', count: 480, color: 'bg-orange-500' }
                  ].map((alert, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-[24px] border border-slate-100">
                       <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-xl bg-white border border-slate-100 flex flex-col items-center justify-center shadow-sm">
                             <span className="text-[8px] font-black text-slate-400 uppercase leading-none">{alert.date.split(' ')[0]}</span>
                             <span className="text-sm font-black text-slate-900">{alert.date.split(' ')[1]}</span>
                          </div>
                          <div>
                             <p className="text-xs font-black text-slate-800 leading-tight">{alert.label}</p>
                             <p className="text-[9px] font-bold text-red-500 uppercase mt-1 flex items-center">
                                <div className={`w-1.5 h-1.5 rounded-full ${alert.color} mr-1.5 animate-pulse`}></div>
                                {alert.count} Pending
                             </p>
                          </div>
                       </div>
                       <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-white rounded-lg transition-all"><BellRing size={16} /></button>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* FEE CONFIG MODAL */}
      {isConfigModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
           <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => setIsConfigModalOpen(false)} />
           <div className="relative bg-white w-full max-w-lg rounded-[48px] shadow-2xl overflow-hidden animate-slide-up border border-slate-100 my-auto">
              <div className="p-10 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                 <div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Fee Architecture</h3>
                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Global Institutional Rates</p>
                 </div>
                 <button onClick={() => setIsConfigModalOpen(false)} className="p-3 text-slate-400 hover:bg-white rounded-2xl shadow-sm transition-all"><X size={24} /></button>
              </div>
              <div className="p-10 space-y-6">
                 {feesConfig.map((fee: any) => (
                    <div key={fee.id} className="space-y-2">
                       <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{fee.label}</label>
                       <div className="relative group">
                          <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-400">₹</span>
                          <input 
                            type="number" 
                            value={fee.amount} 
                            onChange={(e) => handleFeeUpdate(fee.id, e.target.value)}
                            className="w-full pl-10 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-black text-lg focus:bg-white transition-all outline-none focus:ring-4 focus:ring-brand-500/10" 
                          />
                       </div>
                    </div>
                 ))}
                 <Button onClick={saveFeeConfig} className="w-full py-5 text-md rounded-2xl bg-slate-900 mt-4 shadow-xl">
                    <ShieldCheck size={18} className="mr-2" /> Commit New Structure
                 </Button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default FeesManagement;