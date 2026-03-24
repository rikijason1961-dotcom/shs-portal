
import { UserRole, User, Student, Faculty, Notice, Course, FeeTransaction } from '../types';

export const MOCK_USERS: (User | Student | Faculty)[] = [
  {
    id: 'u1',
    name: 'Riki Jason',
    email: 'riki.jason1961@gmail.com',
    role: UserRole.SUPER_ADMIN,
    avatar: 'https://ui-avatars.com/api/?name=Riki+Jason&background=0D8ABC&color=fff',
    tempPassword: 'Riki@7677903296'
  },
  {
    id: 's1',
    name: 'Aarav Gupta',
    email: 'aarav@umu.edu.in',
    role: UserRole.STUDENT,
    studentId: 'UMU23001',
    enrollmentNo: 'UMU23001',
    program: 'B.Tech Computer Science',
    semester: 6,
    batch: '2023-27',
    cgpa: 8.4,
    attendance: 0,
    feesDue: 0,
    status: 'ACTIVE',
    avatar: 'https://ui-avatars.com/api/?name=Aarav+Gupta&background=random',
    tempPassword: 'password123'
  },
  {
    id: 's2',
    name: 'Ishita Roy',
    email: 'ishita@umu.edu.in',
    role: UserRole.STUDENT,
    studentId: 'UMU23002',
    enrollmentNo: 'UMU23002',
    program: 'B.Tech Computer Science',
    semester: 6,
    batch: '2023-27',
    cgpa: 9.1,
    attendance: 0,
    feesDue: 0,
    status: 'ACTIVE',
    avatar: 'https://ui-avatars.com/api/?name=Ishita+Roy&background=random',
    tempPassword: 'password123'
  },
  {
    id: 's3',
    name: 'Kabir Singh',
    email: 'kabir@umu.edu.in',
    role: UserRole.STUDENT,
    studentId: 'UMU23003',
    enrollmentNo: 'UMU23003',
    program: 'B.Tech Computer Science',
    semester: 6,
    batch: '2023-27',
    cgpa: 5.4,
    attendance: 0,
    feesDue: 0,
    status: 'ACTIVE',
    avatar: 'https://ui-avatars.com/api/?name=Kabir+Singh&background=random',
    tempPassword: 'password123'
  }
];

export const MOCK_NOTICES: Notice[] = [];

export const MOCK_COURSES: Course[] = [];

export const MOCK_TRANSACTIONS: FeeTransaction[] = [];
