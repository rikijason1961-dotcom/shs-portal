import React, { useState, useMemo } from 'react';
import { CreditCard, Wallet, ShieldCheck, CheckCircle2, ArrowRight, Download, Loader2, ListChecks, ReceiptText, Banknote, Printer, X } from 'lucide-react';
import { Button } from '../../components/Button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const PaymentPage: React.FC = () => {
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showReceiptPreview, setShowReceiptPreview] = useState(false);
  const navigate = useNavigate();

  // All fees are now bundled together
  const semesterFees = useMemo(() => [
    { id: 'tuition', type: 'Tuition Fee', amount: 45000, desc: 'Even Semester 2024-25' },
    { id: 'hostel', type: 'Hostel & Mess Fee', amount: 32000, desc: 'Block A, Quarter 2' },
    { id: 'exam', type: 'Examination Fee', amount: 2500, desc: 'End-Term Dec 2024' },
    { id: 'transport', type: 'Transport Fee', amount: 12000, desc: 'University Bus Service' },
  ], []);

  const totalAmount = useMemo(() => 
    semesterFees.reduce((acc, curr) => acc + curr.amount, 0), 
  [semesterFees]);

  const handlePay = () => {
    setIsProcessing(true);
    // Simulate payment gateway delay
    setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
    }, 3000);
  };

  const handlePreviewReceipt = () => {
    setShowReceiptPreview(true);
  };

  const handlePrint = () => {
    window.print();
  };

  if (isSuccess) {
    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6 animate-fade-in print:p-0">
            <div className="bg-white rounded-[48px] shadow-premium border border-slate-100 p-12 max-w-xl w-full text-center relative overflow-hidden print:shadow-none print:border-none print:p-0 print:max-w-none">
                <div className="print:hidden">
                    <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center mx-auto mb-8 animate-bounce shadow-lg">
                        <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Clearance Success!</h2>
                    <p className="text-slate-500 font-medium mb-10 leading-relaxed uppercase text-xs tracking-widest">
                        Full semester dues of <span className="text-emerald-600 font-black">₹{totalAmount.toLocaleString()}</span> have been settled. 
                        Reference: <span className="text-slate-900 font-bold">#UMU_TX_CONSOLIDATED</span>
                    </p>
                    <div className="space-y-4">
                        <Button onClick={() => navigate('/')} className="w-full py-5 rounded-2xl shadow-xl">Return to Dashboard</Button>
                        <button 
                            onClick={handlePreviewReceipt}
                            className="text-brand-600 font-black text-xs uppercase tracking-widest hover:underline flex items-center justify-center w-full gap-2 mt-4"
                        >
                            <ReceiptText size={16} /> Preview & Print Receipt
                        </button>
                    </div>
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 blur-[80px] rounded-full -mr-20 -mt-20"></div>
                </div>

                {/* Receipt Preview Modal */}
                {showReceiptPreview && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300 print:static print:bg-white print:p-0">
                        <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col print:shadow-none print:max-h-none print:rounded-none">
                            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10 print:hidden">
                                <div className="flex items-center space-x-3 text-left">
                                    <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                                        <ReceiptText size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-black text-slate-900 text-sm uppercase tracking-tight">Fee Receipt</h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Transaction #UMU_TX_{Date.now()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button 
                                        onClick={handlePrint}
                                        className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center"
                                    >
                                        <Printer size={14} className="mr-2" /> Print Receipt
                                    </button>
                                    <button 
                                        onClick={() => setShowReceiptPreview(false)}
                                        className="p-2.5 bg-slate-100 text-slate-400 rounded-xl hover:bg-slate-200 hover:text-slate-900 transition-all"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto p-12 print:p-0 print:overflow-visible">
                                <div className="bg-white border-2 border-slate-900 p-12 rounded-2xl shadow-sm print:border-none print:shadow-none print:p-0 text-left">
                                    <div className="text-center border-b-2 border-slate-900 pb-8 mb-8">
                                        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Usha Martin University</h1>
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-2">Official Fee Receipt • Academic Session 2024-25</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-8 mb-10">
                                        <div>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Student Details</p>
                                            <p className="text-sm font-black text-slate-900 uppercase">{user?.name}</p>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase">Enrollment: {(user as any).enrollmentNo || 'UMU_LOCAL_001'}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Payment Details</p>
                                            <p className="text-sm font-black text-slate-900 uppercase">Date: {new Date().toLocaleDateString()}</p>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase">Mode: Online Institutional Gateway</p>
                                        </div>
                                    </div>

                                    <div className="border-y border-slate-100 py-6 mb-10">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">
                                                    <th className="pb-4">Description</th>
                                                    <th className="pb-4 text-right">Amount (INR)</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-50">
                                                {semesterFees.map(f => (
                                                    <tr key={f.id}>
                                                        <td className="py-4">
                                                            <p className="text-xs font-black text-slate-900 uppercase">{f.type}</p>
                                                            <p className="text-[9px] font-bold text-slate-400 uppercase">{f.desc}</p>
                                                        </td>
                                                        <td className="py-4 text-right font-black text-slate-900 text-sm">₹{f.amount.toLocaleString()}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                            <tfoot>
                                                <tr className="border-t-2 border-slate-900">
                                                    <td className="pt-6 font-black text-slate-900 uppercase text-sm">Total Paid</td>
                                                    <td className="pt-6 text-right font-black text-brand-600 text-xl">₹{totalAmount.toLocaleString()}</td>
                                                </tr>
                                            </tfoot>
                                        </table>
                                    </div>

                                    <div className="bg-slate-50 p-6 rounded-2xl mb-10 border border-slate-100">
                                        <div className="flex items-center space-x-3 text-emerald-600 mb-2">
                                            <ShieldCheck size={18} />
                                            <p className="text-[10px] font-black uppercase tracking-widest">Payment Verified</p>
                                        </div>
                                        <p className="text-[9px] font-bold text-slate-500 leading-relaxed uppercase">
                                            This is a computer-generated receipt and does not require a physical signature. The transaction has been recorded in the University ERP Core under reference #UMU_TX_{Date.now()}.
                                        </p>
                                    </div>

                                    <div className="text-center pt-8 border-t border-slate-100">
                                        <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">University Registrar Office • Ranchi, Jharkhand</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
            <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Semester Settlement</h1>
                <p className="text-slate-500 font-medium uppercase text-xs tracking-widest mt-1">Consolidated Payment for ODD Session 2024-25</p>
            </div>
            <div className="px-6 py-2 bg-brand-50 text-brand-600 rounded-xl border border-brand-100 flex items-center">
                <ShieldCheck size={16} className="mr-2" />
                <span className="text-[10px] font-black uppercase tracking-widest">Institutional Gateway Active</span>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
                    <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center">
                            <ReceiptText size={18} className="mr-2 text-brand-600" /> Outstanding Invoice Breakdown
                        </h3>
                        <span className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[9px] font-black uppercase border border-red-100">Full Payment Required</span>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {semesterFees.map((fee) => (
                            <div key={fee.id} className="p-8 flex items-center justify-between group bg-white">
                                <div className="flex items-center">
                                    <div className="p-3.5 bg-slate-100 text-slate-500 rounded-2xl mr-5 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                                        <Banknote size={22} />
                                    </div>
                                    <div>
                                        <p className="font-black text-slate-900 text-lg leading-tight uppercase tracking-tight">{fee.type}</p>
                                        <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">{fee.desc}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-black text-slate-900 text-xl tracking-tight">₹{fee.amount.toLocaleString()}</p>
                                    <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mt-1">Verified Charge</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-8 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center text-slate-400">
                            <ListChecks size={18} className="mr-2" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Auto-Bundled Institutional Dues</span>
                        </div>
                        <div className="text-right">
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Sub-Total</p>
                            <p className="text-lg font-black text-slate-900">₹{totalAmount.toLocaleString()}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl">
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                        <div>
                            <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Payment Compliance</h4>
                            <p className="text-sm font-medium text-slate-300 leading-relaxed uppercase max-w-md">
                                All dues must be paid in full to unlock examination admit cards and academic results. Partial payments are not permitted for the current semester.
                            </p>
                        </div>
                        <div className="flex space-x-3">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center">
                                <CreditCard size={24} className="text-brand-400" />
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center">
                                <Wallet size={24} className="text-indigo-400" />
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 blur-[100px] rounded-full -mr-20 -mt-20"></div>
                </div>
            </div>

            <div className="lg:col-span-1">
                <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-10 sticky top-8 flex flex-col">
                    <h3 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-tighter">Final Statement</h3>
                    <div className="space-y-5 mb-10 flex-1">
                        <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-400">
                            <span>Total Dues</span>
                            <span className="text-slate-900">₹{totalAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-400">
                            <span>Processing Fee</span>
                            <span className="text-emerald-500 italic">FREE</span>
                        </div>
                        <div className="pt-8 border-t-2 border-dashed border-slate-100 mt-5">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Grand Total Payable</p>
                            <span className="text-4xl font-black text-brand-600 tracking-tighter">₹{totalAmount.toLocaleString()}</span>
                        </div>
                    </div>

                    <Button 
                        isLoading={isProcessing}
                        onClick={handlePay}
                        className="w-full py-6 text-sm rounded-2xl shadow-xl bg-slate-900 shadow-slate-900/10"
                    >
                        Authorize & Pay All <ArrowRight size={20} className="ml-2" />
                    </Button>

                    <div className="mt-10 pt-8 border-t border-slate-50 text-center">
                        <div className="flex items-center justify-center text-slate-300 space-x-2 mb-4">
                            <ShieldCheck size={16} className="text-emerald-500" />
                            <span className="text-[9px] font-black uppercase tracking-[0.2em]">AES-256 Cloud Secure</span>
                        </div>
                        <p className="text-[8px] font-bold text-slate-400 uppercase leading-relaxed">
                            Clicking 'Authorize' will redirect you to our banking partner. Do not refresh this page.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default PaymentPage;