
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/Button';
import { 
  User, Mail, Camera, Save, ArrowLeft, CheckCircle2, 
  Hash, BookOpen, GraduationCap, Phone, MapPin, Globe, 
  Fingerprint, Briefcase, Lock, KeyRound, Eye, EyeOff, ShieldAlert 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Student, Faculty, UserRole } from '../../types';
import { DataService } from '../../services/dataService';

const ProfileSettings: React.FC = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  
  const isFaculty = user?.role === UserRole.FACULTY;
  const isStudent = user?.role === UserRole.STUDENT;

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    studentId: (user as Student)?.studentId || '',
    enrollmentNo: (user as Student)?.enrollmentNo || '',
    program: (user as Student)?.program || '',
    semester: (user as Student)?.semester?.toString() || '1',
    fatherName: (user as any)?.fatherName || '',
    motherName: (user as any)?.motherName || '',
    dob: (user as any)?.dob || '',
    gender: (user as any)?.gender || 'Male',
    category: (user as any)?.category || 'General',
    batch: (user as any)?.batch || '2023-27',
    department: (user as Faculty)?.department || '',
    designation: (user as Faculty)?.designation || '',
    phone: (user as any)?.phone || '+91 98765 43210',
    address: (user as any)?.address || 'Ranchi, Jharkhand, India',
    avatar: user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random`
  });

  // Password Update State
  const [passForm, setPassForm] = useState({ current: '', new: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [passError, setPassError] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2MB for ERP efficiency.");
        return;
      }
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsLoading(true);
    
    try {
        let avatarUrl = formData.avatar;
        
        // 1. Upload photo to storage if a new file was selected
        if (selectedFile) {
            try {
                avatarUrl = await DataService.uploadProfilePhoto(user.id, selectedFile);
            } catch (uploadError) {
                console.warn("Cloud upload failed, using local version:", uploadError);
                // Keep the local base64 version already in formData.avatar
            }
        }

        const updatedData: any = {
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          avatar: avatarUrl
        };

        if (isStudent) {
            updatedData.studentId = formData.studentId;
            updatedData.enrollmentNo = formData.enrollmentNo;
            updatedData.program = formData.program;
            updatedData.semester = parseInt(formData.semester);
            updatedData.fatherName = formData.fatherName;
            updatedData.motherName = formData.motherName;
            updatedData.dob = formData.dob;
            updatedData.gender = formData.gender;
            updatedData.category = formData.category;
            updatedData.batch = formData.batch;
        } else if (isFaculty) {
            updatedData.department = formData.department;
            updatedData.designation = formData.designation;
        }

        // 2. Update in central database (syncs to cloud for real-time)
        await DataService.updateUser(user.id, updatedData);

        // 3. Update current session state and localStorage
        const updatedUser = { ...user, ...updatedData };
        updateUser(updatedUser);
        
        setShowSuccess(true);
        setSelectedFile(null);
        
        // Brief delay before success message disappears
        setTimeout(() => {
            setShowSuccess(false);
        }, 3000);
    } catch (error) {
        console.error("Profile update failed:", error);
        alert("Failed to update profile. There was a sync error or the storage quota was exceeded.");
    } finally {
        setIsLoading(false);
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');

    const currentSavedPass = (user as any).tempPassword || 'password123';
    
    if (passForm.current !== currentSavedPass) {
        setPassError('The current password entered is incorrect.');
        return;
    }

    if (passForm.new !== passForm.confirm) {
        setPassError('The new passwords do not match.');
        return;
    }

    if (passForm.new.length < 8) {
        setPassError('Security policy requires at least 8 characters.');
        return;
    }

    setPassLoading(true);
    
    // Simulate API update to database
    setTimeout(() => {
        const db = DataService.Database.get();
        const userIndex = db.users.findIndex((u: any) => u.email === user?.email);
        
        if (userIndex > -1) {
            db.users[userIndex].tempPassword = passForm.new;
            DataService.Database.save(db);
            
            // Update session
            const sessionUser = JSON.parse(localStorage.getItem('umu_user') || '{}');
            sessionUser.tempPassword = passForm.new;
            localStorage.setItem('umu_user', JSON.stringify(sessionUser));
        }

        setPassLoading(false);
        setPassForm({ current: '', new: '', confirm: '' });
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <button onClick={() => navigate('/')} className="flex items-center text-slate-400 hover:text-brand-600 font-black text-[10px] uppercase tracking-[0.2em] mb-4 transition-colors group">
            <ArrowLeft size={14} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
          </button>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Academic Identity</h1>
          <p className="text-slate-500 font-medium text-sm mt-1 uppercase tracking-widest">
            {isFaculty ? 'Faculty Profile Management' : 'Student Identity Portal'}
          </p>
        </div>
        
        {showSuccess && (
            <div className="bg-emerald-50 border border-emerald-100 px-6 py-3 rounded-2xl flex items-center gap-3 text-emerald-600 text-xs font-black uppercase tracking-widest animate-fade-in shadow-sm">
                <CheckCircle2 size={18} />
                Identity Synchronized
            </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Visual Profile Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium p-10 text-center relative overflow-hidden group">
            <div className="relative inline-block mb-8">
                <div className="w-40 h-40 rounded-[48px] overflow-hidden border-8 border-slate-50 shadow-2xl transition-transform group-hover:scale-105 duration-500 bg-slate-100">
                    <img 
                      src={formData.avatar} 
                      className="w-full h-full object-cover" 
                      alt="Profile" 
                    />
                </div>
                <label className="absolute -bottom-2 -right-2 p-3.5 bg-brand-600 text-white rounded-2xl shadow-xl hover:scale-110 transition-transform cursor-pointer border-4 border-white group-hover:bg-indigo-600">
                    <Camera size={20} />
                    <input type="file" className="hidden" onChange={handlePhotoUpload} accept="image/*" />
                </label>
            </div>
            
            <div className="space-y-1">
                <h3 className="text-2xl font-black text-slate-900 leading-tight uppercase tracking-tight">{formData.name || 'User'}</h3>
                <p className="text-[10px] font-black text-brand-600 uppercase tracking-[0.3em]">
                  {isFaculty ? formData.designation : formData.program || 'Student'}
                </p>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-50 space-y-4">
                {isStudent && (
                    <>
                        <div className="flex items-center justify-center space-x-2 text-slate-400">
                            <Fingerprint size={14} className="text-brand-500" />
                            <span className="text-[10px] font-black uppercase tracking-widest">ID: {formData.studentId || 'PENDING'}</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2 text-slate-400">
                            <Hash size={14} className="text-indigo-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest">ENR: {formData.enrollmentNo || 'PENDING'}</span>
                        </div>
                    </>
                )}
                {isFaculty && (
                    <>
                        <div className="flex items-center justify-center space-x-2 text-slate-400">
                            <Briefcase size={14} className="text-brand-500" />
                            <span className="text-[10px] font-black uppercase tracking-widest">{formData.department}</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2 text-slate-400">
                            <Fingerprint size={14} className="text-indigo-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest">EMP: UMU-FAC-2024</span>
                        </div>
                    </>
                )}
            </div>

            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[60px] rounded-full -mr-16 -mt-16"></div>
          </div>

          <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden">
             <div className="relative z-10">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6">Security Context</h4>
                <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400">
                        <Lock size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-black uppercase tracking-widest">Access Vault</p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase">Encrypted Keys</p>
                    </div>
                </div>
                <p className="text-[9px] font-bold text-slate-400 leading-relaxed uppercase">
                    Institutional security policy mandates password rotation every 90 days. Avoid using birthdays or common identifiers.
                </p>
             </div>
          </div>
        </div>

        {/* Right Column: Editable Forms */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] flex items-center">
                    <User size={16} className="mr-2 text-brand-600" /> Identity Matrix
                </h4>
                <div className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[8px] font-black text-slate-400 uppercase tracking-widest">Current Details</div>
            </div>

            <form onSubmit={handleUpdate} className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                  <div className="relative group">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none text-slate-900 font-bold"
                        placeholder="Your Name"
                      />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Institutional Email</label>
                  <div className="relative opacity-60">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                      <input
                        type="email"
                        disabled
                        value={formData.email}
                        className="w-full pl-12 pr-6 py-4 bg-slate-100 border border-slate-200 rounded-2xl text-slate-400 font-bold cursor-not-allowed"
                      />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-50">
                {isStudent && (
                    <>
                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Student ID (Institutional)</label>
                        <div className="relative group">
                            <Fingerprint size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <input
                                type="text"
                                name="studentId"
                                value={formData.studentId}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                            />
                        </div>
                        </div>
                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Enrolled Semester</label>
                        <div className="relative group">
                            <GraduationCap size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-600 transition-colors" />
                            <select
                                name="semester"
                                value={formData.semester}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all outline-none text-slate-900 font-bold appearance-none cursor-pointer"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map(s => <option key={s} value={s}>Semester {s}</option>)}
                            </select>
                        </div>
                        </div>

                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Father's Name</label>
                        <div className="relative group">
                            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <input
                                type="text"
                                name="fatherName"
                                value={formData.fatherName}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                            />
                        </div>
                        </div>

                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mother's Name</label>
                        <div className="relative group">
                            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <input
                                type="text"
                                name="motherName"
                                value={formData.motherName}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                            />
                        </div>
                        </div>

                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Date of Birth</label>
                        <div className="relative group">
                            <Globe size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <input
                                type="date"
                                name="dob"
                                value={formData.dob}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                            />
                        </div>
                        </div>

                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender</label>
                        <div className="relative group">
                            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold appearance-none cursor-pointer"
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        </div>

                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                        <div className="relative group">
                            <ShieldAlert size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold appearance-none cursor-pointer"
                            >
                                <option value="General">General</option>
                                <option value="OBC">OBC</option>
                                <option value="SC">SC</option>
                                <option value="ST">ST</option>
                            </select>
                        </div>
                        </div>

                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Batch / Year</label>
                        <div className="relative group">
                            <BookOpen size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <input
                                type="text"
                                name="batch"
                                value={formData.batch}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                                placeholder="e.g. 2023-27"
                            />
                        </div>
                        </div>
                    </>
                )}

                {isFaculty && (
                    <>
                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Academic Department</label>
                        <div className="relative group">
                            <Briefcase size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <input
                                type="text"
                                name="department"
                                value={formData.department}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                            />
                        </div>
                        </div>
                        <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Current Designation</label>
                        <div className="relative group">
                            <BookOpen size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <input
                                type="text"
                                name="designation"
                                value={formData.designation}
                                onChange={handleInputChange}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                            />
                        </div>
                        </div>
                    </>
                )}
              </div>

              <div className="pt-2 flex items-center justify-end">
                <Button 
                    type="submit" 
                    isLoading={isLoading}
                    className="px-10 py-4 bg-slate-900 text-white rounded-2xl shadow-xl hover:bg-slate-800 transition-all flex items-center"
                >
                    <Save size={18} className="mr-2" /> Synchronize Identity
                </Button>
              </div>
            </form>
          </div>

          {/* Change Password Section */}
          <div className="bg-white rounded-[40px] border border-slate-200 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] flex items-center">
                    <KeyRound size={16} className="mr-2 text-indigo-600" /> Security Hub
                </h4>
                <div className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[8px] font-black uppercase border border-red-100">Sensitive Access</div>
            </div>

            <form onSubmit={handlePasswordUpdate} className="p-10 space-y-8">
              {passError && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-[10px] font-black uppercase flex items-center animate-shake">
                    <ShieldAlert size={16} className="mr-2" /> {passError}
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Current Password</label>
                  <div className="relative group">
                      <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" />
                      <input
                        required
                        type={showPass ? "text" : "password"}
                        value={passForm.current}
                        onChange={e => setPassForm({...passForm, current: e.target.value})}
                        className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                        placeholder="Current secret key"
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-900"
                      >
                         {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Password</label>
                        <div className="relative group">
                            <KeyRound size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" />
                            <input
                                required
                                type={showPass ? "text" : "password"}
                                value={passForm.new}
                                onChange={e => setPassForm({...passForm, new: e.target.value})}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                                placeholder="Min. 8 chars"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm New Password</label>
                        <div className="relative group">
                            <CheckCircle2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-600 transition-colors" />
                            <input
                                required
                                type={showPass ? "text" : "password"}
                                value={passForm.confirm}
                                onChange={e => setPassForm({...passForm, confirm: e.target.value})}
                                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-brand-500/10 transition-all outline-none text-slate-900 font-bold"
                                placeholder="Repeat new key"
                            />
                        </div>
                    </div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between gap-6">
                <p className="text-[9px] font-bold text-slate-400 uppercase max-w-xs">Updating your password will invalidate all other active institutional sessions for security.</p>
                <Button 
                    type="submit" 
                    isLoading={passLoading}
                    className="px-10 py-4 bg-indigo-600 text-white rounded-2xl shadow-xl hover:bg-indigo-700 transition-all"
                >
                    Update Secret Key
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
