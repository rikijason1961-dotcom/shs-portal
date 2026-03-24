
import { doc, getDoc, setDoc, onSnapshot, updateDoc, enableNetwork, disableNetwork } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, FIREBASE_READY } from './firebase';
import { 
  UserRole, 
  Student, 
  RegistrationStatus, 
  DatabaseSchema, 
  User, 
  Faculty, 
  Notice, 
  Course, 
  Assignment, 
  Material, 
  ResultRecord, 
  SemesterRegistration, 
  FeeConfig 
} from '../types';
import { MOCK_USERS } from './mockData';

const DB_NAME = 'UMU_ERP_PERSISTENT_V1';
let _isSyncingInternally = false;
let _isCloudDataLoaded = false;

const generateId = (prefix: string) => `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Fix: Exporting AVAILABLE_SUBJECTS as required by academic components
export const AVAILABLE_SUBJECTS = [
  { code: 'CS301', name: 'Software Engineering', credits: 4, type: 'CORE' },
  { code: 'CS302', name: 'Database Management Systems', credits: 4, type: 'CORE' },
  { code: 'CS303', name: 'Microprocessors & Interfacing', credits: 4, type: 'CORE' },
  { code: 'CS304', name: 'Artificial Intelligence', credits: 3, type: 'ELECTIVE' },
  { code: 'CS305', name: 'Cloud Computing', credits: 3, type: 'ELECTIVE' },
  { code: 'HU301', name: 'Values & Ethics', credits: 2, type: 'HUMANITY' },
  { code: 'HU302', name: 'Entrepreneurship Skills', credits: 2, type: 'HUMANITY' },
];

const INITIAL_DATABASE: DatabaseSchema = {
  lastUpdated: 0,
  assets: {
    universityName: "Usha Martin University",
    universityAbbreviation: "UMU",
    logo: "https://ui-avatars.com/api/?name=UMU&background=003d7c&color=fff",
    loginImage: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1600",
    admissionImage: "https://images.unsplash.com/photo-1523050853064-9a48919f187d?auto=format&fit=crop&q=80&w=1600",
    aboutImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1600",
    currentSemester: 'ODD 2024-25',
    passingMarks: 40,
    minAttendance: 75,
    jobs: [
        { id: 1, title: 'Assistant Professor (CSE)', dept: 'Computer Science', category: 'ACADEMIC', type: 'Full-Time', salary: '₹8.4L - ₹12L', desc: 'Seeking experts in AI/ML and Cloud Computing for undergraduate teaching and research mentorship.' },
        { id: 2, title: 'Cloud Infrastructure Lead', dept: 'IT Operations', category: 'TECHNICAL', type: 'Full-Time', salary: '₹12L - ₹18L', desc: 'Manage university cloud infrastructure (GCP/AWS) and ERP systems.' },
        { id: 3, title: 'Admissions Counselor', dept: 'Admissions', category: 'ADMIN', type: 'Full-Time', salary: '₹4.5L - ₹6.5L', desc: 'Guide prospective students through the enrollment process.' }
    ]
  },
  users: MOCK_USERS as (User | Student | Faculty)[],
  validAdmissionIds: ['SHS1234567'],
  notices: [],
  courses: AVAILABLE_SUBJECTS as Course[],
  feesConfig: [
    { id: 'tuition', label: 'Tuition Fee', amount: 45000 },
    { id: 'hostel', label: 'Hostel & Mess', amount: 32000 },
    { id: 'exam', label: 'Examination Fee', amount: 2500 },
    { id: 'transport', label: 'Transport', amount: 12000 }
  ],
  registrations: [],
  backlogRegistrations: [],
  assignments: [
    { id: 'asg_1', title: 'Data Structures Implementation', subject: 'Data Structures', deadline: '2024-11-15', status: 'ACTIVE', faculty: 'Dr. Rajesh' },
    { id: 'asg_2', title: 'ER Diagram Project', subject: 'DBMS', deadline: '2024-11-20', status: 'PENDING', faculty: 'Dr. Anita' }
  ],
  materials: [
    { id: 'mat_1', title: 'Software Engineering Basics', subject: 'Software Engineering', type: 'PDF', size: '1.2 MB', date: '2024-10-20' },
    { id: 'mat_2', title: 'Cloud Architecture Principles', subject: 'Cloud Computing', type: 'VIDEO', duration: '45 mins', date: '2024-10-25' }
  ],
  results: [],
  attendance: {}
};

export const Database = {
  get: (): DatabaseSchema => {
    const local = localStorage.getItem(DB_NAME);
    if (!local) {
      const dbWithTime = { ...INITIAL_DATABASE, lastUpdated: 0 };
      localStorage.setItem(DB_NAME, JSON.stringify(dbWithTime));
      return dbWithTime;
    }
    try {
      const parsed = JSON.parse(local);
      return { 
        ...INITIAL_DATABASE, 
        ...parsed, 
        assets: { ...INITIAL_DATABASE.assets, ...(parsed.assets || {}) },
        users: parsed.users || MOCK_USERS
      };
    } catch (e) {
      return INITIAL_DATABASE;
    }
  },
  save: (db: DatabaseSchema) => {
    try {
      const dbWithTime = { ...db, lastUpdated: Date.now() };
      localStorage.setItem(DB_NAME, JSON.stringify(dbWithTime));
      
      window.dispatchEvent(new Event('umu_data_update'));
      window.dispatchEvent(new Event('umu_assets_update'));
      window.dispatchEvent(new Event('storage_update'));
      window.dispatchEvent(new Event('umu_reg_update'));
    } catch (e) {
      console.error("Critical: Local Storage Save Failed. The database might be too large.", e);
      throw e;
    }
  }
};

// Firestore Sync Listener - Protects Local Changes
let _unsubscribe: (() => void) | null = null;
let _hasEncounteredFatalError = localStorage.getItem('umu_firebase_fatal_error') === 'true';

const startCloudListener = () => {
  if (!FIREBASE_READY || _hasEncounteredFatalError) {
    if (_hasEncounteredFatalError) {
      disableNetwork(db);
      console.info("Cloud Sync is suspended due to a previously detected missing database. Use 'Institutional Architect' to retry.");
    }
    return;
  }
  
  const configDocRef = doc(db, 'system', 'config');
  _unsubscribe = onSnapshot(configDocRef, 
    (docSnap) => {
      _isCloudDataLoaded = true;
      if (_hasEncounteredFatalError) {
        _hasEncounteredFatalError = false;
        localStorage.removeItem('umu_firebase_fatal_error');
      }
      
      if (_isSyncingInternally) return;
      if (docSnap.exists()) {
        const cloudData = docSnap.data() as DatabaseSchema;
        const localData = Database.get();
        
        if ((cloudData.lastUpdated || 0) > (localData.lastUpdated || 0)) {
            localStorage.setItem(DB_NAME, JSON.stringify(cloudData));
            window.dispatchEvent(new Event('umu_data_update'));
            window.dispatchEvent(new Event('umu_assets_update'));
        }
      }
    },
    (error) => {
      _isCloudDataLoaded = true;
      if (error.code === 'not-found') {
        _hasEncounteredFatalError = true;
        localStorage.setItem('umu_firebase_fatal_error', 'true');
        disableNetwork(db).catch(() => {});
        if (_unsubscribe) {
          _unsubscribe();
          _unsubscribe = null;
        }
        console.warn("Firestore Database '(default)' not found. Ensure you have created a Firestore database in 'NATIVE MODE' (not Datastore mode) in the Google Cloud Console.");
        window.dispatchEvent(new CustomEvent('umu_firebase_error', { detail: { code: 'not-found' } }));
      } else {
        console.warn("Firestore snapshot listener failed (likely permission denied). Falling back to local mode.", error);
      }
    }
  );
};

startCloudListener();

const updateDatabase = async (updater: (db: DatabaseSchema) => void) => {
  const db = Database.get();
  updater(db);
  Database.save(db);
  await DataService.syncToCloud();
};

export const DataService = {
  Database,
  getSystemAssets: () => Database.get().assets,
  
  getAllUsers: () => Database.get().users,
  
  deleteUser: async (id: string) => {
    await updateDatabase(db => {
      db.users = db.users.filter(u => u.id !== id);
    });
  },

  updateUser: async (id: string, data: Partial<User | Student | Faculty>) => {
    await updateDatabase(db => {
      const idx = db.users.findIndex(u => u.id === id);
      if (idx > -1) {
        db.users[idx] = { ...db.users[idx], ...data } as any;
      }
    });
  },

  uploadProfilePhoto: async (userId: string, file: File) => {
    if (!FIREBASE_READY) {
      // Fallback for local-only mode (base64)
      return new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }
    
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("UPLOAD_TIMEOUT")), 15000)
    );

    const uploadTask = (async () => {
      try {
        const storageRef = ref(storage, `avatars/${userId}_${Date.now()}`);
        const snapshot = await uploadBytes(storageRef, file);
        return await getDownloadURL(snapshot.ref);
      } catch (error) {
        console.error("Firebase Storage Upload Failed:", error);
        throw error;
      }
    })();
    
    try {
      return await (Promise.race([uploadTask, timeoutPromise]) as Promise<string>);
    } catch (error: any) {
      if (error.message === 'UPLOAD_TIMEOUT') {
        console.warn("Upload timed out, falling back to local preview.");
        // Fallback to base64 if upload hangs
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      }
      throw error;
    }
  },

  createProvisionalStudent: async (admissionId: string, formData: any) => {
    console.log("Creating provisional student:", admissionId);
    const normalizedId = admissionId.trim().toUpperCase();
    
    const provisionalStudent: Student = {
      id: generateId('std_prov'),
      name: formData.fullName,
      email: formData.email,
      role: UserRole.STUDENT,
      studentId: `APP-${normalizedId}`,
      enrollmentNo: normalizedId,
      department: formData.department || 'Computer Science',
      program: formData.course1 || formData.program,
      semester: 1,
      batch: '2026-30',
      cgpa: 0,
      attendance: 0,
      feesDue: 0,
      status: 'PROVISIONAL',
      avatar: formData.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.fullName)}&background=random`,
      admissionData: formData
    };

    await updateDatabase(db => {
      if (!db.validAdmissionIds) db.validAdmissionIds = [];
      if (!db.validAdmissionIds.includes(normalizedId)) {
        db.validAdmissionIds.push(normalizedId);
      }
      db.users = db.users.filter(u => u.email.toLowerCase() !== formData.email.toLowerCase());
      db.users.push(provisionalStudent);
    });
    
    return true;
  },

  isValidEnrollment: (enrollmentNo: string) => {
    const db = Database.get();
    const normalized = enrollmentNo.trim().toUpperCase();
    return (db.validAdmissionIds || []).includes(normalized);
  },

  isDatabaseMissing: () => _hasEncounteredFatalError,

  syncToCloud: async (isManual = false) => {
    if (!FIREBASE_READY) return { success: true, mode: 'LOCAL' };
    
    if (_hasEncounteredFatalError && isManual) {
      _hasEncounteredFatalError = false;
      localStorage.removeItem('umu_firebase_fatal_error');
      startCloudListener();
    }

    if (_hasEncounteredFatalError) return { success: false, mode: 'LOCAL_ONLY', error: 'DATABASE_NOT_FOUND' };

    _isSyncingInternally = true;
    
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("CLOUD_SYNC_TIMEOUT")), 8000)
    );

    const syncTask = (async () => {
      try {
        await enableNetwork(db).catch(() => {});
        const dbData = Database.get();
        const syncTime = Date.now();
        const finalConfig = { ...dbData, lastUpdated: syncTime };
        
        await setDoc(doc(db, 'system', 'config'), finalConfig);
        localStorage.setItem(DB_NAME, JSON.stringify(finalConfig));
        
        if (_hasEncounteredFatalError) {
          _hasEncounteredFatalError = false;
          localStorage.removeItem('umu_firebase_fatal_error');
        }
        
        return { success: true, mode: 'CLOUD' };
      } catch (err: any) {
        if (err.code === 'permission-denied') {
          console.warn("Cloud Sync disabled: Permission denied. Please check Firestore security rules.");
          return { success: false, mode: 'LOCAL_ONLY', error: 'PERMISSION_DENIED' };
        }
        if (err.code === 'not-found') {
          _hasEncounteredFatalError = true;
          localStorage.setItem('umu_firebase_fatal_error', 'true');
          await disableNetwork(db).catch(() => {});
          console.warn("Cloud Sync disabled: Database not found. Ensure you created Firestore in 'NATIVE MODE'.");
          return { success: false, mode: 'LOCAL_ONLY', error: 'DATABASE_NOT_FOUND' };
        }
        throw err;
      }
    })();

    try {
      return await (Promise.race([syncTask, timeoutPromise]) as Promise<any>);
    } catch (err: any) {
      if (err.message === 'CLOUD_SYNC_TIMEOUT') {
        console.warn("Cloud Sync timed out. Operating in local-first mode.");
        return { success: false, mode: 'LOCAL_ONLY', error: 'TIMEOUT' };
      }
      console.error("Cloud Sync Error:", err);
      return { success: false, mode: 'LOCAL_ONLY', error: err.message };
    } finally {
      _isSyncingInternally = false;
    }
  },

  getNotices: async (role: UserRole) => {
    const db = Database.get();
    if (role === UserRole.ADMIN || role === UserRole.SUPER_ADMIN) {
      return db.notices;
    }
    return db.notices.filter(n => n.targetRoles.includes(role));
  },
  
  addNotice: async (notice: Partial<Notice>) => {
    await updateDatabase(db => {
      db.notices.push({ 
        id: generateId('n'), 
        date: new Date().toISOString().split('T')[0],
        priority: 'MEDIUM',
        targetRoles: [],
        content: '',
        title: '',
        ...notice 
      } as Notice);
    });
  },

  deleteNotice: async (id: string) => {
    await updateDatabase(db => {
      db.notices = db.notices.filter(n => n.id !== id);
    });
  },
  
  getStudentsByFilter: (department: string, branch: string, semester: number) => {
    const db = Database.get();
    return db.users.filter(u => 
      u.role === UserRole.STUDENT && 
      (u.status === 'ACTIVE' || u.status === 'PROVISIONAL') &&
      (u as Student).department === department &&
      (u as Student).program === branch &&
      (u as Student).semester === semester
    ) as Student[];
  },
  getStudentRegistration: async (studentId: string) => {
    const db = Database.get();
    return db.registrations.find(r => r.studentId === studentId) || null;
  },
  getStudentAttendance: async (studentId: string) => Database.get().attendance[studentId] || {},
  getSubjects: () => Database.get().courses,
  addSubject: async (subject: Partial<Course>) => {
    await updateDatabase(db => {
      db.courses.push({ 
        id: generateId('c'), 
        department: 'General',
        credits: 0,
        code: '',
        name: '',
        ...subject 
      } as Course);
    });
  },
  deleteSubject: async (code: string) => {
    await updateDatabase(db => {
      db.courses = db.courses.filter(c => c.code !== code);
    });
  },
  getFeesConfig: () => Database.get().feesConfig,
  updateFeesConfig: async (config: FeeConfig[]) => {
    await updateDatabase(db => {
      db.feesConfig = config;
    });
  },
  getResults: async (program?: string) => {
    const db = Database.get();
    return program ? db.results.filter(r => r.program === program) : db.results;
  },
  
  getStudentMarks: (studentId: string) => {
    const db = Database.get();
    // We can derive marks from the results array or a separate marks structure
    // For simplicity, let's look at results where this student is present
    return db.results.find(r => r.studentId === studentId);
  },

  saveStudentMarks: async (studentId: string, resultData: Partial<ResultRecord>) => {
    await updateDatabase(db => {
      const idx = db.results.findIndex(r => r.studentId === studentId && r.semester === resultData.semester);
      if (idx > -1) {
        db.results[idx] = { ...db.results[idx], ...resultData } as ResultRecord;
      } else {
        db.results.push({
          id: generateId('res'),
          studentId,
          date: new Date().toISOString().split('T')[0],
          subjects: [],
          cgpa: 0,
          ...resultData
        } as ResultRecord);
      }
    });
  },

  uploadResult: async (data: Partial<ResultRecord>) => {
    await updateDatabase(db => {
      db.results.push({ 
        id: generateId('res'), 
        date: new Date().toISOString().split('T')[0],
        ...data 
      } as ResultRecord);
    });
  },
  deleteResult: async (id: string) => {
    await updateDatabase(db => {
      db.results = db.results.filter(r => r.id !== id);
    });
  },
  submitRegistration: async (data: Partial<SemesterRegistration>) => {
    await updateDatabase(db => {
      db.registrations = db.registrations.filter(r => r.studentId !== data.studentId);
      db.registrations.push({ 
        ...data, 
        status: RegistrationStatus.PENDING, 
        submittedAt: new Date().toISOString() 
      } as SemesterRegistration);
    });
  },
  getPendingRegistrations: async () => Database.get().registrations.filter(r => r.status === RegistrationStatus.PENDING),
  approveRegistration: async (studentId: string) => {
    await updateDatabase(db => {
      const idx = db.registrations.findIndex(r => r.studentId === studentId);
      if (idx > -1) {
        const reg = db.registrations[idx];
        reg.status = RegistrationStatus.APPROVED;
        reg.approvedAt = new Date().toISOString();
        
        const userIdx = db.users.findIndex(u => u.id === studentId);
        if (userIdx > -1) {
          (db.users[userIdx] as Student).semester = reg.semester;
        }
        window.dispatchEvent(new CustomEvent('umu_reg_update'));
      }
    });
  },
  rejectRegistration: async (studentId: string) => {
    await updateDatabase(db => {
      const idx = db.registrations.findIndex(r => r.studentId === studentId);
      if (idx > -1) {
        db.registrations[idx].status = RegistrationStatus.REJECTED;
        window.dispatchEvent(new CustomEvent('umu_reg_update'));
      }
    });
  },
  markAttendance: async (records: any[]) => {
    await updateDatabase(db => {
      records.forEach(rec => {
        if (!db.attendance[rec.studentId]) db.attendance[rec.studentId] = {};
        const studentAtt = db.attendance[rec.studentId];
        if (!studentAtt[rec.subject]) studentAtt[rec.subject] = { present: 0, total: 0 };
        studentAtt[rec.subject].total += 1;
        if (rec.status === 'PRESENT' || rec.status === 'LATE') studentAtt[rec.subject].present += 1;
      });
    });
  },
  getAssignments: async () => Database.get().assignments,
  publishAssignment: async (assignment: Partial<Assignment>) => {
    await updateDatabase(db => {
      db.assignments.push({ 
        id: generateId('asg'), 
        ...assignment 
      } as Assignment);
    });
  },
  getMaterials: async () => Database.get().materials,
  uploadMaterial: async (material: Partial<Material>) => {
    await updateDatabase(db => {
      db.materials.push({ 
        id: generateId('mat'), 
        date: new Date().toISOString().split('T')[0],
        ...material 
      } as Material);
    });
  },
  submitBacklogRegistration: async (data: any) => {
    await updateDatabase(db => {
      if (!db.backlogRegistrations) db.backlogRegistrations = [];
      db.backlogRegistrations = db.backlogRegistrations.filter(r => r.studentId !== data.studentId);
      db.backlogRegistrations.push({ ...data, status: 'PENDING', submittedAt: new Date().toISOString() });
    });
  },
  getBacklogRegistration: async (studentId: string) => {
    const db = Database.get();
    return (db.backlogRegistrations || []).find(r => r.studentId === studentId) || null;
  },
  
  isCloudLoaded: () => _isCloudDataLoaded,

  updateSystemAsset: async (key: string, value: any) => {
    await updateDatabase(db => {
      (db.assets as any)[key] = value;
    });
  },

  updateSystemAssetLocally: (key: string, value: any) => {
    const db = Database.get();
    (db.assets as any)[key] = value;
    Database.save(db);
  },
};
