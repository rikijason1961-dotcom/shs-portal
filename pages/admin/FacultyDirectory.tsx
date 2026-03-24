import React, { useState, useEffect } from 'react';
import { Briefcase, Search, Plus, BookOpen, Clock, ChevronRight, UserCheck, Users, GraduationCap, X, Mail, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../../components/Button';
import { AuthService } from '../../services/authService';
import { Faculty, UserRole } from '../../types';

const FacultyDirectory: React.FC = () => {
  const [isAppointModalOpen, setIsAppointModalOpen] = useState(false);
  const [facultyList, setFacultyList] = useState<Faculty[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Computer Science',
    branch: 'B.Tech',
    semester: '1',
    subject: '',
    designation: 'Assistant Professor',
    password: ''
  });

  const loadFaculty = () => {
    const allUsers = AuthService.getUsers();
    const facultyOnly = allUsers.filter(u => u.role === UserRole.FACULTY) as Faculty[];
    setFacultyList(facultyOnly);
  };

  useEffect(() => {
    loadFaculty();
    
    const handleUpdate = () => {
      loadFaculty();
    };
    
    window.addEventListener('umu_data_update', handleUpdate);
    return () => window.removeEventListener('umu_data_update', handleUpdate);
  }, []);

  const handleAppoint = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await AuthService.appointFaculty({
        ...formData,
        subjects: formData.subject ? [formData.subject] : []
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsAppointModalOpen(false);
        setFormData({ 
          name: '', 
          email: '', 
          department: 'Computer Science', 
          branch: 'B.Tech',
          semester: '1',
          subject: '',
          designation: 'Assistant Professor', 
          password: '' 
        });
        loadFaculty();
      }, 2000);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Faculty Governance</h1>
          <p className="text-slate-500 font-medium">Manage academic staff, workload, and appointments.</p>
        </div>
        <Button onClick={() => setIsAppointModalOpen(true)} className="bg-slate-900 hover:bg-slate-800 shadow-xl px-10">
           <Plus size={18} className="mr-2" /> Appoint Faculty
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Faculty', val: facultyList.length, sub: 'University Wide', icon: Briefcase, color: 'text-brand-600 bg-brand-50' },
          { label: 'Departments', val: '14', sub: 'Active Blocks', icon: Users, color: 'text-indigo-600 bg-indigo-50' },
          { label: 'Research Staff', val: '64', sub: 'PhD Faculty', icon: GraduationCap, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Presence', val: '88%', sub: 'Avg. Attendance', icon: Clock, color: 'text-orange-600 bg-orange-50' }
        ].map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
             <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center mb-6`}><s.icon size={24} /></div>
             <div>
                <h4 className="text-3xl font-black text-slate-900">{s.val}</h4>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</p>
                <p className="text-[10px] font-bold text-slate-400 mt-2">{s.sub}</p>
             </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden min-h-[400px]">
         <div className="p-8 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Faculty Registry</h3>
            <div className="relative">
               <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
               <input type="text" placeholder="Search staff..." className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black uppercase outline-none focus:ring-4 focus:ring-slate-900/5 w-64" />
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-slate-50/30">
            {facultyList.map((f) => (
              <div key={f.id} className="bg-white p-6 rounded-[32px] border border-slate-200 hover:border-slate-900 transition-all group cursor-pointer relative overflow-hidden shadow-sm">
                 <div className="flex items-start justify-between relative z-10">
                    <div className="flex items-center space-x-4">
                       <img src={f.avatar} className="h-14 w-14 rounded-2xl border border-slate-100 object-cover" alt={f.name} />
                       <div>
                          <h4 className="text-lg font-black text-slate-900 leading-none">{f.name}</h4>
                          <p className="text-[10px] font-black text-brand-600 uppercase tracking-widest mt-2">{f.designation}</p>
                          <div className="flex items-center text-[10px] font-bold text-slate-400 mt-3 uppercase">
                             <BookOpen size={12} className="mr-1" /> {f.department}
                          </div>
                       </div>
                    </div>
                    <button className="p-2 text-slate-300 group-hover:text-slate-900"><ChevronRight size={20} /></button>
                 </div>
                 <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between relative z-10">
                    <div className="flex items-center text-[10px] font-black uppercase text-slate-400">
                       <Mail size={12} className="mr-1" /> {f.email}
                    </div>
                    <div className="flex items-center text-[9px] font-black uppercase tracking-widest text-emerald-500">
                       <UserCheck size={12} className="mr-1" /> ACTIVE
                    </div>
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* Appoint Faculty Modal / Drawer */}
      {isAppointModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
           <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md" onClick={() => !isLoading && setIsAppointModalOpen(false)} />
           <div className="relative bg-white w-full max-w-xl rounded-[48px] shadow-2xl overflow-hidden animate-slide-up border border-slate-100 my-auto">
              {success ? (
                <div className="p-20 text-center">
                   <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[36px] flex items-center justify-center mx-auto mb-10 shadow-lg animate-bounce">
                      <CheckCircle2 size={48} />
                   </div>
                   <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Appointed!</h2>
                   <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed uppercase text-xs tracking-widest">
                      The faculty account is now active. They can log in using their university email.
                   </p>
                </div>
              ) : (
                <>
                  <div className="p-10 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                     <div>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">New Faculty Appointment</h3>
                        <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Generate ERP Access Credentials</p>
                     </div>
                     <button onClick={() => setIsAppointModalOpen(false)} className="p-3 text-slate-400 hover:bg-white hover:text-slate-900 rounded-2xl shadow-sm transition-all">
                        <X size={24} />
                     </button>
                  </div>
                  
                  <form onSubmit={handleAppoint} className="p-10 space-y-6">
                     <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                        <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 outline-none font-bold" placeholder="e.g. Dr. Ramesh Gupta" />
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">University Email</label>
                           <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white outline-none font-bold" placeholder="name@umu.ac.in" />
                        </div>
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Temp Password</label>
                           <input required type="text" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white outline-none font-bold" placeholder="••••••••" />
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
                           <select value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none">
                              <option>Computer Science</option>
                              <option>Management</option>
                              <option>Agriculture</option>
                              <option>Legal Studies</option>
                           </select>
                        </div>
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Branch</label>
                           <select value={formData.branch} onChange={(e) => setFormData({...formData, branch: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none">
                              <option>B.Tech</option>
                              <option>M.Tech</option>
                              <option>BCA</option>
                              <option>MCA</option>
                              <option>MBA</option>
                              <option>BBA</option>
                           </select>
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Semester</label>
                           <select value={formData.semester} onChange={(e) => setFormData({...formData, semester: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none">
                              {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>{s}</option>)}
                           </select>
                        </div>
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
                           <input required type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white outline-none font-bold" placeholder="e.g. Data Structures" />
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Designation</label>
                           <select value={formData.designation} onChange={(e) => setFormData({...formData, designation: e.target.value})} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none">
                              <option>Professor</option>
                              <option>Associate Professor</option>
                              <option>Assistant Professor</option>
                              <option>Visiting Faculty</option>
                           </select>
                        </div>
                     </div>

                     <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-start space-x-4 mb-4">
                        <AlertCircle size={20} className="text-brand-600 mt-1" />
                        <p className="text-[10px] font-bold text-brand-900 leading-relaxed uppercase">The new faculty will be required to reset their password upon first authentication to the portal.</p>
                     </div>

                     <Button type="submit" isLoading={isLoading} className="w-full py-5 text-md rounded-2xl shadow-xl bg-slate-900">
                        <ShieldCheck size={18} className="mr-2" /> Finalize Appointment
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

export default FacultyDirectory;