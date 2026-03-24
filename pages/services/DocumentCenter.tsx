import React, { useState } from 'react';
import { FileText, Download, Eye, FileDigit, FileSignature, X, Calendar, Database, Tag, HardDrive, Info, Loader2, Printer } from 'lucide-react';

interface Document {
  name: string;
  type: string;
  date: string;
  size: string;
  category: string;
  description: string;
}

const DocumentCenter: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [previewDoc, setPreviewDoc] = useState<Document | null>(null);
  const [downloadingName, setDownloadingName] = useState<string | null>(null);

  const documents: Document[] = [
    { 
        name: 'Semester V Marksheet', 
        type: 'PDF', 
        date: 'Oct 20, 2024', 
        size: '1.2 MB', 
        category: 'Results',
        description: 'Official digitized marksheet for the ODD Semester 2023-24 examination cycle.'
    },
    { 
        name: 'Course Enrollment Form', 
        type: 'PDF', 
        date: 'Sept 15, 2024', 
        size: '0.8 MB', 
        category: 'Academic',
        description: 'A copy of your semester registration and elective choices for the current session.'
    },
    { 
        name: 'Identity Proof Document', 
        type: 'JPG', 
        date: 'July 04, 2023', 
        size: '2.4 MB', 
        category: 'Personal',
        description: 'Student ID card copy uploaded during the admission verification process.'
    },
    { 
        name: 'Previous Fee Receipt', 
        type: 'PDF', 
        date: 'Aug 12, 2024', 
        size: '0.4 MB', 
        category: 'Finance',
        description: 'Transaction confirmation for the partial payment of Semester VI tuition fees.'
    },
  ];

  const handleDownload = async (doc: Document) => {
    setDownloadingName(doc.name);
    await new Promise(r => setTimeout(r, 1000));

    const content = `
UMU DIGITAL VAULT - OFFICIAL RECORD
-----------------------------------
Document: ${doc.name}
Category: ${doc.category}
Uploaded: ${doc.date}
Format: ${doc.type}
Size: ${doc.size}
-----------------------------------
Authentication: SHA-256 Verified
Institution: Usha Martin University
-----------------------------------
This is a secure institutional copy.
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${doc.name.replace(/\s+/g, '_')}_UMU.pdf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    setDownloadingName(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const handlePreview = (doc: Document) => {
    setPreviewDoc(doc);
  };

  const closeModal = () => setSelectedDoc(null);
  const closePreview = () => setPreviewDoc(null);

  return (
    <div className="p-8 animate-fade-in relative min-h-screen">
        <div className="flex items-center justify-between mb-8">
            <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Document Center</h1>
                <p className="text-slate-500 font-medium">Your digital academic locker.</p>
            </div>
            <button className="flex items-center px-6 py-3 bg-brand-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest shadow-glow hover:bg-brand-700 transition-all active:scale-95">
                <FileSignature size={18} className="mr-2" /> Request New Doc
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            {[
                { label: 'Certificates', count: '04', icon: FileDigit, color: 'text-brand-600 bg-brand-50' },
                { label: 'Marksheets', count: '05', icon: FileText, color: 'text-indigo-600 bg-indigo-50' },
                { label: 'Fee Receipts', count: '08', icon: FileSignature, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Forms', count: '02', icon: FileText, color: 'text-orange-600 bg-orange-50' },
            ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center group hover:border-brand-200 transition-colors">
                    <div className={`p-3 rounded-2xl mr-4 transition-transform group-hover:scale-110 ${stat.color}`}>
                        <stat.icon size={24} />
                    </div>
                    <div>
                        <p className="text-2xl font-black text-slate-900">{stat.count}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                    </div>
                </div>
            ))}
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="font-black text-slate-900 text-sm">Recent Documents</h3>
                <div className="flex items-center space-x-2">
                    <input type="text" placeholder="Search files..." className="px-4 py-1.5 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-brand-500/20 w-48 lg:w-64" />
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-slate-100">
                            <th className="p-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Filename</th>
                            <th className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                            <th className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</th>
                            <th className="p-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Size</th>
                            <th className="p-6"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {documents.map((doc, i) => (
                            <tr 
                                key={i} 
                                onClick={() => setSelectedDoc(doc)}
                                className="hover:bg-brand-50/30 transition-colors group cursor-pointer"
                            >
                                <td className="p-6">
                                    <div className="flex items-center">
                                        <div className="p-2.5 bg-slate-100 rounded-lg mr-3 text-slate-500 group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                                            <FileText size={18} />
                                        </div>
                                        <span className="font-bold text-slate-900 text-sm">{doc.name}</span>
                                    </div>
                                </td>
                                <td className="p-6 text-center text-xs font-bold text-slate-500">{doc.date}</td>
                                <td className="p-6 text-center">
                                    <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest group-hover:bg-white transition-colors">{doc.category}</span>
                                </td>
                                <td className="p-6 text-center text-xs font-bold text-slate-400">{doc.size}</td>
                                <td className="p-6 text-right" onClick={(e) => e.stopPropagation()}>
                                    <div className="flex items-center justify-end space-x-2">
                                        <button 
                                            onClick={() => setSelectedDoc(doc)}
                                            className="p-2 text-slate-400 hover:text-brand-600 hover:bg-white rounded-lg transition-colors"
                                        >
                                            <Eye size={16} />
                                        </button>
                                        <button 
                                            onClick={() => handlePreview(doc)}
                                            className="p-2 text-slate-400 hover:text-brand-600 hover:bg-white rounded-lg transition-colors"
                                        >
                                            <Printer size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Document Detail Modal */}
        {selectedDoc && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 animate-fade-in">
                <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={closeModal} />
                <div className="relative bg-white w-full max-w-4xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-slide-up border border-slate-100">
                    <div className="w-full md:w-1/2 bg-slate-50 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
                        <div className="w-full aspect-[3/4] bg-white rounded-3xl shadow-premium border border-slate-200 p-8 flex flex-col items-center justify-center text-center group">
                            <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
                                <FileText size={40} />
                            </div>
                            <h4 className="text-lg font-black text-slate-800 mb-2">{selectedDoc.name}</h4>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] mb-8">Digital Document Preview</p>
                            <div className="w-full border-t border-slate-100 pt-8 flex justify-center space-x-1">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="h-1.5 w-8 bg-slate-100 rounded-full" />
                                ))}
                            </div>
                            <p className="text-[10px] text-slate-300 font-medium mt-4">Confidential University Record</p>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 p-8 lg:p-12 relative flex flex-col">
                        <button onClick={closeModal} className="absolute top-6 right-6 p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-900 rounded-full transition-all">
                            <X size={24} />
                        </button>
                        <div className="mb-8">
                            <span className="px-3 py-1 bg-brand-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest">{selectedDoc.category}</span>
                            <h2 className="text-3xl font-black text-slate-900 mt-4 leading-tight">{selectedDoc.name}</h2>
                            <p className="text-slate-500 font-medium text-sm mt-3 leading-relaxed">{selectedDoc.description}</p>
                        </div>
                        <div className="space-y-4 mb-10 flex-1">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-slate-50 rounded-2xl flex items-center space-x-3">
                                    <div className="text-slate-400"><Calendar size={18} /></div>
                                    <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Uploaded On</p><p className="text-xs font-bold text-slate-900">{selectedDoc.date}</p></div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl flex items-center space-x-3">
                                    <div className="text-slate-400"><HardDrive size={18} /></div>
                                    <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">File Size</p><p className="text-xs font-bold text-slate-900">{selectedDoc.size}</p></div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl flex items-center space-x-3">
                                    <div className="text-slate-400"><Tag size={18} /></div>
                                    <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Extension</p><p className="text-xs font-bold text-slate-900">{selectedDoc.type}</p></div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl flex items-center space-x-3">
                                    <div className="text-slate-400"><Database size={18} /></div>
                                    <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Storage</p><p className="text-xs font-bold text-slate-900">Encrypted Cloud</p></div>
                                </div>
                            </div>
                        </div>
                        <div className="flex space-x-4">
                            <button 
                                onClick={() => handlePreview(selectedDoc)}
                                className="flex-1 py-4 bg-brand-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-glow flex items-center justify-center hover:bg-brand-700 transition-all active:scale-95"
                            >
                                <Printer size={18} className="mr-2" />
                                Preview & Print
                            </button>
                            <button className="p-4 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all active:scale-95">
                                <Info size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}
        {/* Print Preview Modal */}
        {previewDoc && (
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8 animate-fade-in">
                <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" onClick={closePreview} />
                <div className="relative bg-white w-full max-w-3xl rounded-[32px] shadow-2xl overflow-hidden flex flex-col animate-slide-up border border-slate-100 max-h-[90vh]">
                    <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-brand-50 text-brand-600 rounded-xl">
                                <FileText size={20} />
                            </div>
                            <div>
                                <h3 className="font-black text-slate-900 text-sm">{previewDoc.name}</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Document Preview</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={handlePrint}
                                className="flex items-center px-4 py-2 bg-slate-900 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all"
                            >
                                <Printer size={14} className="mr-2" /> Print Now
                            </button>
                            <button onClick={closePreview} className="p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-900 rounded-full transition-all">
                                <X size={20} />
                            </button>
                        </div>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-12 bg-slate-50">
                        <div className="bg-white shadow-xl rounded-xl p-12 min-h-[800px] mx-auto max-w-[600px] border border-slate-200 print:shadow-none print:border-none print:p-0 print:m-0 print:max-w-none">
                            <div className="text-center mb-12 border-b-2 border-slate-900 pb-8">
                                <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-2">Usha Martin University</h1>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Official Institutional Record</p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Document Type</p>
                                        <p className="text-sm font-black text-slate-900 uppercase">{previewDoc.category}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Date Issued</p>
                                        <p className="text-sm font-black text-slate-900 uppercase">{previewDoc.date}</p>
                                    </div>
                                </div>

                                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4">Document Details</h4>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-xs">
                                            <span className="text-slate-500">File Name:</span>
                                            <span className="font-bold text-slate-900">{previewDoc.name}</span>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-slate-500">File Size:</span>
                                            <span className="font-bold text-slate-900">{previewDoc.size}</span>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-slate-500">Verification ID:</span>
                                            <span className="font-mono font-bold text-brand-600">UMU-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Description</h4>
                                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                        {previewDoc.description}
                                    </p>
                                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                        This document is a certified copy from the Usha Martin University Digital Vault. 
                                        It is digitally signed and verified for academic and administrative purposes.
                                    </p>
                                </div>

                                <div className="pt-12 mt-12 border-t border-slate-100 flex justify-between items-end">
                                    <div className="space-y-2">
                                        <div className="w-32 h-12 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center italic text-slate-300 text-[10px]">Digital Seal</div>
                                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Registrar Office</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Generated On</p>
                                        <p className="text-[10px] font-bold text-slate-900">{new Date().toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default DocumentCenter;