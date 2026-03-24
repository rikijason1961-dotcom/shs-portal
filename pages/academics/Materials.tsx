import React, { useState, useEffect } from 'react';
import { BookMarked, Download, FileText, Video, ExternalLink, Search, X, Printer } from 'lucide-react';
import { DataService } from '../../services/dataService';

const Materials: React.FC = () => {
  const [materials, setMaterials] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [previewItem, setPreviewItem] = useState<any>(null);

  const loadData = async () => {
    const data = await DataService.getMaterials();
    setMaterials(data);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
    window.addEventListener('umu_data_update', loadData);
    return () => window.removeEventListener('umu_data_update', loadData);
  }, []);

  const handlePreview = (item: any) => {
    setPreviewItem(item);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto print:p-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Study Materials</h1>
          <p className="text-slate-500 font-medium">Resources and lecture notes synchronized in real-time.</p>
        </div>
        <div className="relative group">
           <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" />
           <input type="text" placeholder="Search resources..." className="pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-[20px] text-xs font-bold outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 w-64 lg:w-80 shadow-sm" />
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center animate-pulse text-slate-400 font-bold uppercase tracking-widest text-xs">Accessing University Repository...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 print:hidden">
          {materials.map((item, i) => (
            <div key={i} className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden hover:shadow-2xl hover:border-brand-300 transition-all group">
              <div className="p-8">
                 <div className={`w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6 shadow-sm text-slate-400`}>
                    {item.type === 'VIDEO' ? <Video size={30} /> : <FileText size={30} />}
                 </div>
                 <div className="mb-8">
                    <span className="text-[10px] font-black text-brand-600 uppercase tracking-widest">{item.subject}</span>
                    <h3 className="text-xl font-black text-slate-900 mt-2 leading-tight min-h-[3rem]">{item.title}</h3>
                 </div>
                 <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest border-t border-slate-50 pt-8">
                    <span>{item.type} • {item.size || item.duration}</span>
                    <span>{item.date}</span>
                 </div>
              </div>
              <button 
                onClick={() => handlePreview(item)}
                className="w-full py-5 bg-slate-50 border-t border-slate-100 font-black text-[10px] uppercase tracking-[0.2em] text-slate-600 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all active:scale-95"
              >
                 <FileText size={16} className="mr-2" /> {item.type === 'VIDEO' ? 'Watch Content' : 'Preview & Print'}
              </button>
            </div>
          ))}
          {materials.length === 0 && (
            <div className="lg:col-span-3 py-32 text-center bg-white rounded-[64px] border-4 border-dashed border-slate-100">
               <BookMarked size={48} className="mx-auto text-slate-200 mb-6" />
               <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No resources uploaded yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300 print:static print:bg-white print:p-0">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col print:shadow-none print:max-h-none print:rounded-none">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10 print:hidden">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  {previewItem.type === 'VIDEO' ? <Video size={20} /> : <FileText size={20} />}
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-sm uppercase tracking-tight">Content Preview</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{previewItem.subject} • {previewItem.title}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {previewItem.type !== 'VIDEO' && (
                  <button 
                    onClick={handlePrint}
                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center"
                  >
                    <Printer size={14} className="mr-2" /> Print Now
                  </button>
                )}
                <button 
                  onClick={() => setPreviewItem(null)}
                  className="p-2.5 bg-slate-100 text-slate-400 rounded-xl hover:bg-slate-200 hover:text-slate-900 transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-12 print:p-0 print:overflow-visible">
              {previewItem.type === 'VIDEO' ? (
                <div className="aspect-video bg-slate-900 rounded-3xl flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <Video size={64} className="text-white/20 mx-auto mb-4" />
                    <p className="text-white font-black uppercase tracking-[0.3em] text-[10px]">Video Stream Interface</p>
                    <p className="text-white/40 text-[8px] mt-2 uppercase font-bold tracking-widest">Secure University Media Server</p>
                  </div>
                </div>
              ) : (
                <div className="max-w-3xl mx-auto bg-white border border-slate-200 p-12 rounded-2xl shadow-sm print:border-none print:shadow-none print:p-0">
                  <div className="border-b-2 border-slate-900 pb-8 mb-8">
                    <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-2">{previewItem.title}</h2>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">{previewItem.subject} • Academic Resource</p>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="h-4 bg-slate-100 rounded-full w-3/4"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-full"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-5/6"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-2/3"></div>
                    <div className="py-8 border-y border-slate-50 my-8">
                       <div className="aspect-[4/3] bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                          <FileText size={48} className="text-slate-200" />
                       </div>
                    </div>
                    <div className="h-4 bg-slate-100 rounded-full w-full"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-3/4"></div>
                    <div className="h-4 bg-slate-100 rounded-full w-full"></div>
                  </div>

                  <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center">
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Uploaded on: {previewItem.date}</p>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">University Repository v2.0</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Materials;