
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  FACULTY = 'FACULTY',
  STUDENT = 'STUDENT'
}

export enum RegistrationStatus {
  NOT_STARTED = 'NOT_STARTED',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  tempPassword?: string;
  status?: 'PROVISIONAL' | 'ACTIVE' | 'INACTIVE' | 'GRADUATED';
}

export interface Student extends User {
  studentId: string;
  enrollmentNo: string;
  department?: string;
  program: string;
  semester: number;
  batch: string;
  cgpa: number;
  attendance: number;
  feesDue: number;
  admissionData?: any;
}

export interface Faculty extends User {
  department: string;
  designation: string;
  subjects: string[];
  employeeId?: string;
  branch?: string;
  semester?: number;
}

export interface SemesterRegistration {
  studentId: string;
  studentName: string;
  enrollmentNo: string;
  semester: number;
  selectedSubjects: string[];
  status: RegistrationStatus;
  submittedAt: string;
  approvedAt?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  targetRoles: UserRole[];
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  department: string;
  type?: string;
}

export interface FeeTransaction {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  type: 'TUITION' | 'HOSTEL' | 'TRANSPORT' | 'EXAM';
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
}

export interface SystemAssets {
  universityName: string;
  universityAbbreviation: string;
  logo: string;
  loginImage: string;
  admissionImage: string;
  aboutImage: string;
  currentSemester: string;
  passingMarks: number;
  minAttendance: number;
  jobs: Job[];
}

export interface Job {
  id: number;
  title: string;
  dept: string;
  category: 'ACADEMIC' | 'TECHNICAL' | 'ADMIN';
  type: 'Full-Time' | 'Part-Time' | 'Contract';
  salary: string;
  desc: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  status: 'ACTIVE' | 'PENDING' | 'COMPLETED';
  faculty: string;
}

export interface Material {
  id: string;
  title: string;
  subject: string;
  type: 'PDF' | 'VIDEO' | 'DOC';
  size?: string;
  duration?: string;
  date: string;
}

export interface FeeConfig {
  id: string;
  label: string;
  amount: number;
}

export interface ResultRecord {
  id: string;
  studentId: string;
  studentName: string;
  enrollmentNo: string;
  program: string;
  semester: number;
  subjects: {
    code: string;
    name: string;
    marks: number;
    grade: string;
  }[];
  cgpa: number;
  date: string;
}

export interface AttendanceRecord {
  present: number;
  total: number;
}

export interface DatabaseSchema {
  lastUpdated: number;
  assets: SystemAssets;
  users: (User | Student | Faculty)[];
  validAdmissionIds: string[];
  notices: Notice[];
  courses: Course[];
  feesConfig: FeeConfig[];
  registrations: SemesterRegistration[];
  backlogRegistrations: any[];
  assignments: Assignment[];
  materials: Material[];
  results: ResultRecord[];
  attendance: { [studentId: string]: { [subjectCode: string]: AttendanceRecord } };
}

export interface AuthState {
  user: User | Student | Faculty | null;
  isAuthenticated: boolean;
  token: string | null;
}
