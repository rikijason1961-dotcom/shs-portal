
import { User, UserRole, Student, Faculty } from '../types';
import { DataService, Database } from './dataService';
import { FIREBASE_READY } from './firebase';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const AuthService = {
  getUsers: (): (User | Student | Faculty)[] => {
    return Database.get().users;
  },

  login: async (email: string, password?: string): Promise<User | Student | Faculty> => {
    // Wait for cloud data to load if it's the first time in a new session
    if (FIREBASE_READY && !DataService.isCloudLoaded()) {
      console.log("Waiting for cloud data synchronization...");
      let attempts = 0;
      while (!DataService.isCloudLoaded() && attempts < 15) {
        await new Promise(r => setTimeout(r, 200));
        attempts++;
      }
    }
    
    await delay(800);
    // CRITICAL: Pull from fresh database to handle refresh/sync scenarios
    const dbData = Database.get();
    const users = dbData.users;
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) throw new Error('Account not found in university records');

    const currentPass = (user as any).tempPassword || 'password123';
    if (password !== currentPass) {
      throw new Error('Invalid security credentials');
    }

    return user;
  },
  
  register: async (userData: any): Promise<void> => {
    await delay(1200);
    const db = Database.get();
    
    if (!DataService.isValidEnrollment(userData.enrollmentNo)) {
      throw new Error(`Enrollment ID ${userData.enrollmentNo} is not registered in Admissions.`);
    }

    const existingUser = db.users.find(u => u.email.toLowerCase() === userData.email.toLowerCase() && u.status === 'ACTIVE');
    if (existingUser) throw new Error('Institutional email is already registered.');

    // Convert Provisional student to Active
    const existingIdx = db.users.findIndex((u: any) => 
      u.enrollmentNo?.toUpperCase() === userData.enrollmentNo.toUpperCase()
    );

    if (existingIdx === -1) {
      throw new Error('Registry fault: Admission ID found but Dossier is missing.');
    }

    const provRecord = db.users[existingIdx];
    const activatedStudent: Student = {
      ...provRecord,
      name: userData.name || provRecord.name,
      email: userData.email || provRecord.email,
      status: 'ACTIVE',
      tempPassword: userData.password,
      semester: 1,
      cgpa: 0,
      feesDue: 91500 // Bundled initial dues
    } as any;

    db.users[existingIdx] = activatedStudent;
    Database.save(db);
    
    // Ensure cloud sync for new registrations
    if (FIREBASE_READY) {
      await DataService.syncToCloud().catch(err => console.warn("Cloud sync failed after registration:", err));
    }
  },

  appointFaculty: async (facultyData: any): Promise<void> => {
    const db = Database.get();
    if (db.users.some(u => u.email.toLowerCase() === facultyData.email.toLowerCase())) {
      throw new Error('Email already assigned.');
    }

    const newFaculty: Faculty = {
      id: `fac_${Date.now()}`,
      name: facultyData.name,
      email: facultyData.email,
      role: UserRole.FACULTY,
      department: facultyData.department,
      designation: facultyData.designation,
      branch: facultyData.branch,
      semester: parseInt(facultyData.semester),
      subjects: facultyData.subjects || [],
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(facultyData.name)}&background=003d7c&color=fff`,
      tempPassword: facultyData.password,
      status: 'ACTIVE'
    } as any;

    db.users.push(newFaculty);
    Database.save(db);
    
    // Ensure cloud sync for new faculty
    if (FIREBASE_READY) {
      await DataService.syncToCloud().catch(err => console.warn("Cloud sync failed after faculty appointment:", err));
    }
  },

  // Fix: Implementation of missing resetPassword
  resetPassword: async (email: string, newPass: string): Promise<void> => {
    await delay(1000);
    const db = Database.get();
    const idx = db.users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (idx === -1) throw new Error('Account not found in university records');
    db.users[idx].tempPassword = newPass;
    Database.save(db);
    
    // Ensure cloud sync for password reset
    if (FIREBASE_READY) {
      await DataService.syncToCloud().catch(err => console.warn("Cloud sync failed after password reset:", err));
    }
  },
  
  logout: async () => {
    await delay(300);
  }
};
