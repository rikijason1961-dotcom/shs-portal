import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AdmissionsPortal from './pages/AdmissionsPortal';
import AboutUniversity from './pages/AboutUniversity';
import CareerPage from './pages/CareerPage';
import ProfileSettings from './pages/settings/ProfileSettings';
import PaymentPage from './pages/accounts/PaymentPage';
import TimeTable from './pages/academics/TimeTable';
import AttendanceDetail from './pages/academics/AttendanceDetail';
import DocumentCenter from './pages/services/DocumentCenter';
import Assignments from './pages/academics/Assignments';
import Materials from './pages/academics/Materials';
import Curriculum from './pages/academics/Curriculum';
import SemesterRegistration from './pages/student/SemesterRegistration';
import BacklogRegistration from './pages/exams/BacklogRegistration';
import Results from './pages/exams/Results';
import ExamSchedule from './pages/exams/ExamSchedule';
import AdmitCard from './pages/exams/AdmitCard';
import Messages from './pages/services/Messages';
import NoticeBoard from './pages/governance/NoticeBoard';
import FacultyAttendance from './pages/faculty/AttendanceControl';
import FacultyMarks from './pages/faculty/MarksEntry';
import FacultySubjects from './pages/faculty/FacultySubjects';
import FacultyStudents from './pages/faculty/FacultyStudents';
import FacultyAssignments from './pages/faculty/FacultyAssignments';
import FacultyMaterials from './pages/faculty/FacultyMaterials';
import FacultyTimetable from './pages/faculty/FacultyTimetable';
import FacultyNotices from './pages/faculty/FacultyNotices';
import AdminStudentDirectory from './pages/admin/StudentDirectory';
import AdminStudentDetail from './pages/admin/StudentDetail';
import AdminFacultyDirectory from './pages/admin/FacultyDirectory';
import AdminFeeManagement from './pages/admin/FeesManagement';
import AdminNoticeControl from './pages/admin/NoticeControl';
import AdminCourseManagement from './pages/admin/CourseManagement';
import AdminExamManagement from './pages/admin/ExamManagement';
import AdminResultApproval from './pages/admin/ResultApproval';
import AdminAttendanceMonitoring from './pages/admin/AttendanceMonitoring';
import AdminTimetableMaster from './pages/admin/TimetableMaster';
import AdminSystemSettings from './pages/admin/SystemSettings';
import AdminResultManagement from './pages/admin/ResultManagement';
import RegistrationApprovals from './pages/admin/RegistrationApprovals';

const ProtectedLayout: React.FC = () => {
  const { isAuthenticated, isInitialized } = useAuth();
  
  if (!isInitialized) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Verifying Identity...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            
            <Route path="/student/profile" element={<ProfileSettings />} />
            <Route path="/student/accounts/payment" element={<PaymentPage />} />
            <Route path="/student/accounts/receipt" element={<DocumentCenter />} />
            <Route path="/student/academics/attendance" element={<AttendanceDetail />} />
            <Route path="/student/academics/assignments" element={<Assignments />} />
            <Route path="/student/academics/materials" element={<Materials />} />
            <Route path="/student/academics/timetable" element={<TimeTable />} />
            <Route path="/student/academics/curriculum" element={<Curriculum />} />
            <Route path="/student/academics/registration" element={<SemesterRegistration />} />
            <Route path="/student/exams/backlog" element={<BacklogRegistration />} />
            <Route path="/student/exams/schedule" element={<ExamSchedule />} />
            <Route path="/student/exams/admit-card" element={<AdmitCard />} />
            <Route path="/student/exams/results" element={<Results />} />
            <Route path="/student/messages" element={<Messages />} />
            <Route path="/student/notice-board" element={<NoticeBoard />} />
            
            <Route path="/faculty/academics/classes" element={<FacultySubjects />} />
            <Route path="/faculty/academics/attendance" element={<FacultyAttendance />} />
            <Route path="/faculty/academics/timetable" element={<FacultyTimetable />} />
            <Route path="/faculty/academics/assignments" element={<FacultyAssignments />} />
            <Route path="/faculty/academics/materials" element={<FacultyMaterials />} />
            <Route path="/faculty/academics/students" element={<FacultyStudents />} />
            <Route path="/faculty/exams/marks" element={<FacultyMarks />} />
            <Route path="/faculty/messages" element={<Messages />} />
            <Route path="/faculty/profile" element={<ProfileSettings />} />
            <Route path="/faculty/notices" element={<FacultyNotices />} />
            
            <Route path="/admin/students/directory" element={<AdminStudentDirectory />} />
            <Route path="/admin/students/detail/:id" element={<AdminStudentDetail />} />
            <Route path="/admin/students/attendance" element={<AdminAttendanceMonitoring />} />
            <Route path="/admin/faculty/directory" element={<AdminFacultyDirectory />} />
            <Route path="/admin/academics/courses" element={<AdminCourseManagement />} />
            <Route path="/admin/academics/timetable" element={<AdminTimetableMaster />} />
            <Route path="/admin/academics/approvals" element={<RegistrationApprovals />} />
            <Route path="/admin/finance/fees" element={<AdminFeeManagement />} />
            <Route path="/admin/governance/notices" element={<AdminNoticeControl />} />
            <Route path="/admin/governance/exams" element={<AdminExamManagement />} />
            <Route path="/admin/governance/results" element={<AdminResultApproval />} />
            <Route path="/admin/exams/results" element={<AdminResultManagement />} />
            <Route path="/admin/governance/logs" element={<AdminSystemSettings />} />
            <Route path="/admin/messages" element={<Messages />} />
            <Route path="/admin/profile" element={<ProfileSettings />} />
            <Route path="/settings/config" element={<AdminSystemSettings />} />
          </Route>

          <Route path="/admissions" element={<AdmissionsPortal />} />
          <Route path="/about" element={<AboutUniversity />} />
          <Route path="/careers" element={<CareerPage />} />
          
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;