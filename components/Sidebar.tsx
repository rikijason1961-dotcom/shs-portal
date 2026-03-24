
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  Calendar, 
  FileText, 
  LogOut,
  GraduationCap,
  CreditCard,
  Settings,
  Briefcase,
  Layers,
  ChevronRight,
  X,
  BookMarked,
  MessageCircle,
  ClipboardCheck,
  ShieldCheck,
  Database,
  BellRing,
  Activity,
  Terminal,
  FileCheck,
  UserCheck,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DataService } from '../services/dataService';
import { UserRole } from '../types';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [assets, setAssets] = useState(DataService.getSystemAssets());

  useEffect(() => {
    const update = () => setAssets(DataService.getSystemAssets());
    window.addEventListener('umu_assets_update', update);
    return () => window.removeEventListener('umu_assets_update', update);
  }, []);

  const isSuperAdmin = user?.role === UserRole.SUPER_ADMIN;
  const isAdmin = user?.role === UserRole.ADMIN || isSuperAdmin;
  const isFaculty = user?.role === UserRole.FACULTY;
  const isStudent = user?.role === UserRole.STUDENT;

  const getMenuItems = () => {
    if (isAdmin) {
      const items = [
        { name: 'Control Center', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Student Records', icon: Users, path: '/admin/students/directory' },
        { name: 'Faculty Registry', icon: Briefcase, path: '/admin/faculty/directory' },
        { name: 'Course Catalog', icon: Layers, path: '/admin/academics/courses' },
        { name: 'Reg. Approvals', icon: UserCheck, path: '/admin/academics/approvals' },
        { name: 'Official Results', icon: FileCheck, path: '/admin/exams/results' },
        { name: 'Finance Module', icon: CreditCard, path: '/admin/finance/fees' },
        { name: 'Global Notices', icon: BellRing, path: '/admin/governance/notices' },
      ];
      
      if (isSuperAdmin) {
        items.push(
          { name: 'System Logs', icon: Terminal, path: '/admin/governance/logs' },
          { name: 'Settings', icon: Settings, path: '/settings/config' }
        );
      }
      return items;
    }

    if (isFaculty) {
      return [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Assigned Classes', icon: BookOpen, path: '/faculty/academics/classes' },
        { name: 'Result Hub', icon: FileCheck, path: '/student/exams/results' },
        { name: 'Gradebook', icon: ClipboardCheck, path: '/faculty/exams/marks' },
        { name: 'Academic Calendar', icon: Calendar, path: '/faculty/academics/timetable' },
        { name: 'Learning Content', icon: BookMarked, path: '/faculty/academics/materials' },
        { name: 'Faculty Notices', icon: BellRing, path: '/faculty/notices' },
        { name: 'Collaborations', icon: MessageCircle, path: '/faculty/messages' },
      ];
    }

    if (isStudent) {
      return [
        { name: 'My Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Subject Registration', icon: UserCheck, path: '/student/academics/registration' },
        { name: 'Backlog Entry', icon: AlertTriangle, path: '/student/exams/backlog' },
        { name: 'Study Curriculum', icon: GraduationCap, path: '/student/academics/curriculum' },
        { name: 'Presence Tracker', icon: Activity, path: '/student/academics/attendance' },
        { name: 'Exam Hub', icon: FileText, path: '/student/exams/schedule' },
        { name: 'Academic Results', icon: FileCheck, path: '/student/exams/results' },
        { name: 'Fee Ledger', icon: CreditCard, path: '/student/accounts/payment' },
        { name: 'Cloud Locker', icon: Database, path: '/student/accounts/receipt' },
        { name: 'Notice Board', icon: BellRing, path: '/student/notice-board' },
      ];
    }

    return [];
  };

  const menuItems = getMenuItems();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const abbreviation = assets.universityAbbreviation || "SHS";

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-lg shadow-xl border border-white/10"
      >
        {isOpen ? <X size={24} /> : <LayoutDashboard size={24} />}
      </button>

      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-[#0c1e33] text-slate-400 transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} flex flex-col border-r border-white/5`}>
        
        <div className="p-8 flex items-center space-x-4 border-b border-white/5">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1 shadow-glow overflow-hidden cursor-pointer" onClick={() => navigate('/')}>
            <img src={assets.logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="flex-1 overflow-hidden">
            <h1 className="text-white font-black text-xs tracking-tight leading-none uppercase truncate">{assets.universityName}</h1>
            <p className="text-[8px] font-black text-brand-400 tracking-widest mt-1 uppercase">Unified {abbreviation} ERP</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-8 px-4 space-y-1.5 custom-scrollbar">
          <p className="px-4 text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4">
            {isSuperAdmin ? 'Full Access Control' : isAdmin ? 'Admin Operations' : isFaculty ? 'Teaching Console' : 'Learner Portal'}
          </p>
          
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `
                flex items-center space-x-3 px-4 py-3 rounded-xl transition-all group
                ${isActive 
                  ? 'bg-brand-600 text-white shadow-glow translate-x-1' 
                  : 'hover:bg-white/5 hover:text-white'}
              `}
            >
              <item.icon size={18} className="transition-transform group-hover:scale-110" />
              <span className="text-[12px] font-bold tracking-tight">{item.name}</span>
              <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-40 transition-opacity" />
            </NavLink>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5 bg-black/20">
          <div className="flex items-center space-x-3 mb-6 px-2">
            <div className="w-9 h-9 rounded-lg border border-white/10 bg-slate-800 overflow-hidden">
              <img src={user?.avatar} className="w-full h-full object-cover" alt="Avatar" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-[11px] font-black text-white truncate">{user?.name}</p>
              <div className="flex items-center space-x-1.5 mt-0.5">
                <div className={`w-1.5 h-1.5 rounded-full ${isSuperAdmin ? 'bg-red-500' : isAdmin ? 'bg-brand-400' : isFaculty ? 'bg-indigo-400' : 'bg-emerald-400'}`}></div>
                <p className="text-[8px] font-bold text-slate-400 truncate uppercase tracking-widest">{user?.role.replace('_', ' ')}</p>
              </div>
            </div>
            {isSuperAdmin && <ShieldCheck size={14} className="text-red-500" />}
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-widest group"
          >
            <LogOut size={16} className="group-hover:rotate-12 transition-transform" />
            <span>Secure Exit</span>
          </button>
        </div>
      </aside>

      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30 animate-fade-in"
        />
      )}
    </>
  );
};

export default Sidebar;
