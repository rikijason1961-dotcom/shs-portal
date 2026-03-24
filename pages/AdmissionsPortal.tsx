
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { DataService } from '../services/dataService';
import { 
  CheckCircle2, User, GraduationCap, ChevronRight, BookOpen, 
  ShieldCheck, Sparkle, Printer, X, FileText, Mail, 
  Building2, Award, Bus, Home, Briefcase, FileCheck,
  Upload, Stethoscope, Landmark, Globe, Scale, UserPlus,
  AlertTriangle, History, Search, Info, MapPin, Heart, Plus, ListChecks, Fingerprint, Clock
} from 'lucide-react';

const AdmissionsPortal: React.FC = () => {
  const [isApplying, setIsApplying] = useState(false);
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [assets, setAssets] = useState(DataService.getSystemAssets());
  const [admissionId, setAdmissionId] = useState('');
  const navigate = useNavigate();

  const photoInputRef = useRef<HTMLInputElement>(null);
  const signInputRef = useRef<HTMLInputElement>(null);

  // COMPREHENSIVE 13-SECTION STATE
  const [formData, setFormData] = useState({
    // 1. Personal Info
    fullName: '', fatherName: '', motherName: '', guardianName: '',
    dob: '', age: '', gender: 'Male', maritalStatus: 'Single',
    nationality: 'Indian', domicileState: 'Jharkhand', category: 'General',
    minorityStatus: 'No', religion: '', aadhar: '', bloodGroup: '',

    // 2 & 3. Contact & Emergency
    mobile: '', whatsappEnabled: 'Yes', altMobile: '', email: '',
    presentStreet: '', presentDist: '', presentState: 'Jharkhand', presentPin: '',
    sameAsPresent: false,
    permStreet: '', permDist: '', permState: 'Jharkhand', permPin: '',
    emergencyName: '', emergencyRelation: '', emergencyMobile: '',

    // 4. Academic Table
    academics: {
      ten: { exam: '10th', board: '', school: '', year: '', subjects: '', marks: '', max: '', percent: '', medium: 'English' },
      twelve: { exam: '12th', board: '', school: '', year: '', subjects: '', marks: '', max: '', percent: '', medium: 'English' },
      diploma: { exam: 'Diploma', board: '', school: '', year: '', subjects: '', marks: '', max: '', percent: '', medium: 'English' },
      grad: { exam: 'Graduation', board: '', school: '', year: '', subjects: '', marks: '', max: '', percent: '', medium: 'English' },
      pg: { exam: 'Post-Graduation', board: '', school: '', year: '', subjects: '', marks: '', max: '', percent: '', medium: 'English' },
    },

    // 5. Course Details
    programLevel: 'UG', faculty: 'Faculty of Engineering', 
    department: 'Engineering',
    course1: 'B.Tech Computer Science', course2: '', course3: '',
    specialization: '', studyMode: 'Regular', session: '2026-27',
    preferenceOrder: '1st Choice',

    // 6. Entrance Exam
    entranceName: '', entranceAuth: '', entranceAppNo: '', entranceRoll: '', entranceYear: '', entranceScore: '',

    // 7. Work Exp
    workExpMonths: '', orgName: '', designation: '', workDuration: '', natureOfWork: '',

    // 8. Research (Ph.D)
    researchArea: '', researchTitle: '', synopsisUploaded: 'No', supervisor: '', publications: '',

    // 9. Medical
    disability: 'No', disabilityDetail: '', chronicIllness: 'No', medicalCertUploaded: 'No',

    // 10. Hostel & Transport
    hostelReq: 'No', hostelType: 'Boys', foodPref: 'Veg', transportReq: 'No',

    // 11. Scholarship
    scholarshipReq: 'No', scholarshipType: 'Merit-Based', annualIncome: '', incomeCertUploaded: 'No',

    // 12. Documents Checklist
    docsUploaded: ['Passport Photo', 'Signature', '10th Marksheet', '12th Marksheet', 'Aadhar Card', 'Migration Certificate'],

    // 13. Assets
    photo: null as string | null,
    signature: null as string | null,

    // 13. Declaration
    agreed: false, place: 'Ranchi', date: new Date().toISOString().split('T')[0]
  });

  const coursesList = [
    "B.Tech Computer Science", "B.Tech Mining", "B.Tech Mechanical", "B.Tech Civil",
    "MBA Finance", "MBA Marketing", "MBA HR", "MCA", "BBA", "BCA", 
    "B.Sc Agriculture", "M.Sc Agriculture", "LLB", "LLM", "Ph.D Engineering",
    "Ph.D Management", "Diploma Mining", "Diploma Mechanical", "B.A English", "B.Com"
  ];

  const departmentsList = [
    "Engineering", "Management", "Science", "Arts", "Commerce", "Agriculture", "Law"
  ];

  useEffect(() => {
    const update = () => setAssets(DataService.getSystemAssets());
    window.addEventListener('umu_assets_update', update);
    return () => window.removeEventListener('umu_assets_update', update);
  }, []);

  const updateForm = (field: string, value: any) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      if (field === 'dob' && value) {
        const birthDate = new Date(value);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        if (today.getMonth() < birthDate.getMonth() || (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())) age--;
        newData.age = age.toString();
      }

      if (field === 'sameAsPresent' && value === true) {
        newData.permStreet = prev.presentStreet;
        newData.permDist = prev.presentDist;
        newData.permState = prev.presentState;
        newData.permPin = prev.presentPin;
      }
      return newData;
    });
  };

  const updateAcademic = (level: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      academics: {
        ...prev.academics,
        [level]: { ...prev.academics[level as keyof typeof prev.academics], [field]: value }
      }
    }));
  };

  const handleFileUpload = (field: 'photo' | 'signature', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 800 * 1024) {
        alert("Image too large. Please upload an image under 800KB for cloud synchronization.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => updateForm(field, reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const startApplication = () => {
    const randomDigits = Math.floor(1000000 + Math.random() * 8999999);
    setAdmissionId(`SHS${randomDigits}`);
    setIsApplying(true);
    setStep(1);
  };

  const handleNext = () => {
    window.scrollTo(0,0);
    setStep(prev => prev + 1);
  };
  const handleBack = () => {
    window.scrollTo(0,0);
    setStep(prev => prev - 1);
  };

  const handleFinalSubmit = async () => {
    if (!formData.agreed) {
      alert("Please agree to the declaration before submitting.");
      return;
    }
    console.log("Final submission triggered for:", admissionId);
    setIsLoading(true);
    try {
      const result = await DataService.createProvisionalStudent(admissionId, formData);
      console.log("Provisional student created locally:", result);
      setIsLoading(false);
      setStep(9);
      console.log("Step set to 9 (Acknowledgment)");
    } catch (err: any) {
      console.error("Submission failed:", err);
      const msg = err.message?.includes("QuotaExceededError") 
        ? "Storage full. Your photos are too large." 
        : "Submission error. Check your connection or reduce image sizes.";
      alert(msg);
      setIsLoading(false);
    }
  };

  const steps = [
    { id: 1, title: 'PERSONAL', icon: User },
    { id: 2, title: 'CONTACT', icon: Home },
    { id: 3, title: 'ACADEMIC', icon: GraduationCap },
    { id: 4, title: 'PROGRAM', icon: BookOpen },
    { id: 5, title: 'PROFESSIONAL', icon: Briefcase },
    { id: 6, title: 'CAMPUS', icon: Building2 },
    { id: 7, title: 'DOCUMENTS', icon: Upload },
    { id: 8, title: 'AUDIT', icon: FileCheck }
  ];

  const DataField = ({ label, value, className = "" }: { label: string, value: any, className?: string }) => (
    <div className={`space-y-1 ${className}`}>
       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
       <p className="text-xs font-black text-slate-900 uppercase truncate">{value || '---'}</p>
    </div>
  );

  const AuditSection = ({ title, id, children }: { title: string, id: string, children?: React.ReactNode }) => (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 mb-6 overflow-hidden relative">
       <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center">
             <span className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center mr-3 text-[10px] font-black">{id}</span>
             {title}
          </h3>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
       </div>
       {children}
    </div>
  );

  const PrintableReceipt = () => (
    <div className="printable-document print-only text-slate-900 bg-white">
      <div className="border-[10px] border-slate-900 p-10 min-h-screen relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b-4 border-slate-900 pb-8 mb-10">
          <div className="flex items-center space-x-8">
            <div className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center p-3">
              <img src={assets.logo} className="w-full h-full object-contain brightness-0 invert" alt="Logo" />
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tighter uppercase leading-none">{assets.universityName}</h1>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mt-3">Registrar Office • Official Admission Acknowledgment 2026</p>
              <div className="mt-4 flex gap-8 text-[11px] font-black uppercase">
                 <span className="bg-slate-100 px-3 py-1 rounded">Application No: {admissionId}</span>
                 <span className="bg-slate-100 px-3 py-1 rounded">Submission: {new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <div className="w-32 h-40 border-4 border-slate-900 rounded-xl overflow-hidden bg-slate-50 flex items-center justify-center">
             {formData.photo ? <img src={formData.photo} className="w-full h-full object-cover" /> : <p className="text-[10px] font-black uppercase text-slate-300">Photo</p>}
          </div>
        </div>

        {/* 1. PERSONAL */}
        <div className="mb-8">
           <h3 className="text-xs font-black uppercase tracking-widest bg-slate-900 text-white px-4 py-2 mb-4">01. Applicant Profile</h3>
           <div className="grid grid-cols-3 gap-y-4 gap-x-10">
              <DataField label="Full Name" value={formData.fullName} className="col-span-2" />
              <DataField label="Gender" value={formData.gender} />
              <DataField label="Father's Name" value={formData.fatherName} />
              <DataField label="Mother's Name" value={formData.motherName} />
              <DataField label="DOB / Age" value={`${formData.dob} (${formData.age} yrs)`} />
              <DataField label="Category" value={formData.category} />
              <DataField label="Aadhaar ID" value={formData.aadhar} />
              <DataField label="Nationality" value={formData.nationality} />
           </div>
        </div>

        {/* 2 & 3. COMMUNICATION */}
        <div className="mb-8">
           <h3 className="text-xs font-black uppercase tracking-widest bg-slate-900 text-white px-4 py-2 mb-4">02 & 03. Residency & Contact</h3>
           <div className="grid grid-cols-2 gap-y-4 gap-x-10">
              <DataField label="Mobile" value={formData.mobile} />
              <DataField label="Institutional Email" value={formData.email} />
              <DataField label="Present Residence" value={`${formData.presentStreet}, ${formData.presentDist}, ${formData.presentState} - ${formData.presentPin}`} className="col-span-2" />
              <DataField label="Permanent Residence" value={`${formData.permStreet}, ${formData.permDist}, ${formData.permState} - ${formData.permPin}`} className="col-span-2" />
              <DataField label="Emergency Hub" value={`${formData.emergencyName} (${formData.emergencyRelation}) - ${formData.emergencyMobile}`} className="col-span-2" />
           </div>
        </div>

        {/* 4. ACADEMIC TABLE */}
        <div className="mb-8">
           <h3 className="text-xs font-black uppercase tracking-widest bg-slate-900 text-white px-4 py-2 mb-4">04. Academic Merit Records</h3>
           <table className="w-full border-collapse border-2 border-slate-900 text-[10px]">
              <thead>
                 <tr className="bg-slate-100 font-black uppercase">
                    <th className="border border-slate-900 p-2 text-left">Level</th>
                    <th className="border border-slate-900 p-2 text-left">Board/Uni</th>
                    <th className="border border-slate-900 p-2 text-left">School/College</th>
                    <th className="border border-slate-900 p-2 text-center">Year</th>
                    <th className="border border-slate-900 p-2 text-center">% Score</th>
                 </tr>
              </thead>
              <tbody className="font-bold">
                 {Object.entries(formData.academics).map(([key, val]) => (
                   <tr key={key}>
                      <td className="border border-slate-900 p-2 uppercase">{(val as any).exam}</td>
                      <td className="border border-slate-900 p-2">{(val as any).board || 'N/A'}</td>
                      <td className="border border-slate-900 p-2">{(val as any).school || 'N/A'}</td>
                      <td className="border border-slate-900 p-2 text-center">{(val as any).year || 'N/A'}</td>
                      <td className="border border-slate-900 p-2 text-center">{(val as any).percent || 'N/A'}</td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>

        {/* Footer & Signatures */}
        <div className="mt-auto pt-10 border-t-2 border-slate-200 flex justify-between items-end">
           <div className="text-center">
              <div className="w-56 h-20 bg-slate-50 border-2 border-slate-100 rounded-2xl mb-3 flex items-center justify-center p-2">
                 {formData.signature ? <img src={formData.signature} className="max-h-full" /> : <p className="text-[10px] text-slate-300">Sign Required</p>}
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest">Candidate Signature</p>
           </div>
           <div className="text-right">
              <div className="mt-8 italic text-slate-200 border-b border-slate-900 pb-1">Registrar Authorized Stamp</div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mt-3">SHS-SEC-{Date.now()}</p>
           </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] -rotate-[30deg]">
           <h1 className="text-[12rem] font-black uppercase">{assets.universityAbbreviation}</h1>
        </div>
      </div>
    </div>
  );

  if (step === 9) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-fade-in print:bg-white print:p-0">
        <PrintableReceipt />
        <div className="max-w-4xl w-full bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-200 print:hidden">
           <div className="md:w-1/3 bg-[#003d7c] p-12 text-white flex flex-col justify-between">
              <div>
                 <CheckCircle2 size={56} className="text-emerald-400 mb-8" />
                 <h2 className="text-4xl font-black uppercase leading-[0.9] mb-6">Process <br/> Complete.</h2>
                 <p className="text-blue-200 text-xs font-bold uppercase tracking-widest leading-loose">
                    Institutional Key: {admissionId} <br/>
                    Status: PENDING AUDIT
                 </p>
              </div>
           </div>
           <div className="flex-1 p-10 lg:p-16 flex flex-col justify-center text-center md:text-left">
              <div className="mb-10">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3">Registry Acknowledgment Number</p>
                 <h3 className="text-6xl font-black text-[#003d7c] tracking-tighter">{admissionId}</h3>
              </div>
              <div className="bg-emerald-50 p-8 rounded-[32px] border border-emerald-100 mb-12">
                 <p className="text-[11px] font-black text-emerald-900 uppercase tracking-widest">Digital Sync Successful</p>
                 <p className="text-[10px] font-bold text-emerald-700 leading-relaxed uppercase mt-2">
                    Kindly generate your official printed receipt. This document is required for the upcoming counseling session at the main campus.
                 </p>
              </div>
              <div className="space-y-4">
                 <button 
                  onClick={() => window.print()} 
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] shadow-xl hover:bg-slate-800 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98]"
                 >
                    <Printer size={20} /> Print Admission Receipt
                 </button>
                 <button onClick={() => navigate('/login')} className="w-full py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] hover:text-[#003d7c] text-center border border-transparent hover:border-slate-100 rounded-2xl transition-all">
                    Proceed to Portal Login
                 </button>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col selection:bg-brand-100">
      <header className="h-20 bg-white/90 backdrop-blur-xl flex items-center justify-between px-6 lg:px-12 border-b border-slate-100 sticky top-0 z-[60] shadow-sm print:hidden">
        <div className="flex items-center space-x-4 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 bg-[#003d7c] rounded-2xl flex items-center justify-center p-2 shadow-lg overflow-hidden">
             <img src={assets.logo} alt="Logo" className="w-full h-full object-contain brightness-0 invert" />
          </div>
          <div>
            <h1 className="text-base font-black text-slate-900 tracking-tighter uppercase leading-none">{assets.universityName}</h1>
            <p className="text-[8px] font-black text-brand-600 tracking-[0.3em] uppercase mt-1">Admission Gateway 2026-27</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
           {isApplying && <button onClick={() => setIsApplying(false)} className="text-slate-400 hover:text-red-500 font-black text-[10px] uppercase tracking-widest transition-colors mr-4">Abort Process</button>}
           <Link to="/login" className="px-8 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-600 transition-all shadow-lg shadow-slate-900/10">Sign In</Link>
        </div>
      </header>

      {!isApplying ? (
        <main className="flex-1 flex flex-col justify-center animate-fade-in py-16 px-6 relative overflow-hidden print:hidden">
           <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-24 items-center relative z-10">
              <div className="space-y-10">
                 <div className="inline-flex items-center space-x-2 px-5 py-2 bg-brand-50 border border-brand-100 text-brand-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
                    <Sparkle size={14} className="fill-brand-500" /> <span>Fresh Openings for 2026</span>
                 </div>
                 <h1 className="text-6xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85] uppercase">
                    Shape Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#003d7c] to-indigo-600">Ambition.</span>
                 </h1>
                 <p className="text-lg text-slate-500 font-medium max-w-lg leading-relaxed">
                    Official enrollment portal for Undergraduate, Postgraduate, and Doctoral programs. Secure your academic future today.
                 </p>
                 <button onClick={startApplication} className="px-12 py-6 bg-[#003d7c] text-white rounded-3xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:scale-105 transition-all flex items-center group">
                    Begin Application <ChevronRight size={20} className="ml-3 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
              <div className="hidden lg:block relative group">
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#003d7c]/20 to-transparent rounded-[80px] z-10"></div>
                 <img src={assets.admissionImage} className="w-full rounded-[80px] shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000 object-cover aspect-square" alt="Campus" />
                 <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white rounded-[40px] shadow-2xl p-6 flex flex-col items-center justify-center animate-bounce z-20 border border-slate-50">
                    <History size={32} className="text-[#003d7c] mb-2" />
                    <p className="text-[9px] font-black text-slate-900 uppercase">Legacy</p>
                    <p className="text-xs font-black text-slate-400">12+ YEARS</p>
                 </div>
              </div>
           </div>
        </main>
      ) : (
        <main className="flex-1 flex flex-col lg:flex-row animate-fade-in overflow-hidden h-[calc(100vh-80px)] print:h-auto print:overflow-visible">
           <aside className="lg:w-72 bg-[#001d3d] p-8 flex flex-col justify-between shrink-0 overflow-y-auto print:hidden">
              <div className="space-y-10">
                 <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mb-12">Process Matrix</p>
                 <div className="space-y-12">
                    {steps.map((s) => (
                       <div key={s.id} className="flex items-start space-x-5 relative">
                          <div className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center shrink-0 transition-all duration-500 ${step === s.id ? 'bg-white border-white text-[#003d7c] shadow-[0_0_20px_rgba(255,255,255,0.3)]' : step > s.id ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-transparent border-white/10 text-white/20'}`}>
                             {step > s.id ? <CheckCircle2 size={20} /> : <s.icon size={20} />}
                          </div>
                          <div className={`pt-1.5 transition-opacity ${step >= s.id ? 'opacity-100' : 'opacity-20'}`}>
                             <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white leading-none mb-1">{s.title}</h4>
                             <p className="text-[8px] font-bold text-blue-400 uppercase tracking-widest">Section 0{s.id}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </aside>

           <div className="flex-1 p-8 lg:p-12 overflow-y-auto bg-[#f8fafc] print:bg-white print:p-0">
              <div className="max-w-6xl mx-auto">
                 
                 {/* STEP 1: PERSONAL INFORMATION */}
                 {step === 1 && (
                    <div className="animate-slide-up space-y-10">
                       <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">1. Applicant Bio-Identity Matrix</h2>
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          <div className="md:col-span-3 space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name (as per 10th cert)</label>
                             <input value={formData.fullName} onChange={e => updateForm('fullName', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none focus:ring-4 focus:ring-[#003d7c]/5 focus:border-[#003d7c] transition-all" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Father's Name</label>
                             <input value={formData.fatherName} onChange={e => updateForm('fatherName', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mother's Name</label>
                             <input value={formData.motherName} onChange={e => updateForm('motherName', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Guardian Name</label>
                             <input value={formData.guardianName} onChange={e => updateForm('guardianName', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Date of Birth</label>
                             <input type="date" value={formData.dob} onChange={e => updateForm('dob', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Age (Auto-Calculated)</label>
                             <input readOnly value={formData.age} className="w-full px-6 py-4 bg-slate-100 border border-slate-200 rounded-3xl font-bold text-sm text-slate-500" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender</label>
                             <select value={formData.gender} onChange={e => updateForm('gender', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none cursor-pointer">
                                <option>Male</option><option>Female</option><option>Other</option>
                             </select>
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Marital Status</label>
                             <select value={formData.maritalStatus} onChange={e => updateForm('maritalStatus', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none">
                                <option>Single</option><option>Married</option><option>Other</option>
                             </select>
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nationality</label>
                             <input value={formData.nationality} onChange={e => updateForm('nationality', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                             <select value={formData.category} onChange={e => updateForm('category', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none">
                                <option>General</option><option>OBC</option><option>SC</option><option>ST</option><option>EWS</option>
                             </select>
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Aadhaar ID</label>
                             <input value={formData.aadhar} onChange={e => updateForm('aadhar', e.target.value)} placeholder="XXXX-XXXX-XXXX" className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Blood Group</label>
                             <input value={formData.bloodGroup} onChange={e => updateForm('bloodGroup', e.target.value)} className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none" />
                          </div>
                       </div>
                       <Button onClick={handleNext} className="w-full py-5 rounded-[24px] shadow-xl text-xs uppercase tracking-widest">Continue to Residency <ChevronRight size={16} className="ml-2" /></Button>
                    </div>
                 )}

                 {/* STEP 2: CONTACT & RESIDENCY */}
                 {step === 2 && (
                    <div className="animate-slide-up space-y-12">
                       <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">2 & 3. Communication & Residency</h2>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-6">
                             <h4 className="text-xs font-black text-[#003d7c] uppercase tracking-widest flex items-center border-b border-slate-200 pb-3"><Mail size={16} className="mr-2" /> Digital Link</h4>
                             <div className="grid grid-cols-1 gap-5">
                                <div className="flex gap-4">
                                   <div className="flex-1 space-y-2">
                                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Mobile Number</label>
                                      <input value={formData.mobile} onChange={e => updateForm('mobile', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-sm outline-none" />
                                   </div>
                                   <div className="w-28 space-y-2">
                                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">WhatsApp?</label>
                                      <select value={formData.whatsappEnabled} onChange={e => updateForm('whatsappEnabled', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-sm outline-none">
                                         <option>Yes</option><option>No</option>
                                      </select>
                                   </div>
                                </div>
                                <div className="space-y-2">
                                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Institutional Email</label>
                                   <input type="email" value={formData.email} onChange={e => updateForm('email', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-sm outline-none" />
                                </div>
                             </div>
                          </div>

                          <div className="space-y-6">
                             <h4 className="text-xs font-black text-red-600 uppercase tracking-widest flex items-center border-b border-slate-200 pb-3"><Heart size={16} className="mr-2" /> SOS Emergency Link</h4>
                             <div className="space-y-5">
                                <div className="space-y-2">
                                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Guardian Name</label>
                                   <input value={formData.emergencyName} onChange={e => updateForm('emergencyName', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-sm outline-none" />
                                </div>
                                <div className="grid grid-cols-2 gap-5">
                                   <div className="space-y-2">
                                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Relationship</label>
                                      <input value={formData.emergencyRelation} onChange={e => updateForm('emergencyRelation', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-sm outline-none" />
                                   </div>
                                   <div className="space-y-2">
                                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">SOS Number</label>
                                      <input value={formData.emergencyMobile} onChange={e => updateForm('emergencyMobile', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-sm outline-none" />
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>

                       <div className="space-y-10 pt-10 border-t border-slate-200">
                          <div className="flex items-center justify-between">
                             <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Registry Addresses</h4>
                             <label className="flex items-center space-x-3 cursor-pointer">
                                <input type="checkbox" checked={formData.sameAsPresent} onChange={e => updateForm('sameAsPresent', e.target.checked)} className="w-5 h-5 accent-[#003d7c] rounded" />
                                <span className="text-[10px] font-black uppercase text-slate-400">Permanent same as Present</span>
                             </label>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                             <div className="space-y-5">
                                <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-l-4 border-[#003d7c] pl-3">Present Address</h5>
                                <textarea rows={3} value={formData.presentStreet} onChange={e => updateForm('presentStreet', e.target.value)} placeholder="Village / City / Street" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none" />
                                <div className="grid grid-cols-2 gap-4">
                                   <input placeholder="District" value={formData.presentDist} onChange={e => updateForm('presentDist', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-xs" />
                                   <input placeholder="PIN" value={formData.presentPin} onChange={e => updateForm('presentPin', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-xs" />
                                </div>
                             </div>
                             <div className="space-y-5">
                                <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-l-4 border-[#003d7c] pl-3">Permanent Address</h5>
                                <textarea disabled={formData.sameAsPresent} rows={3} value={formData.permStreet} onChange={e => updateForm('permStreet', e.target.value)} placeholder="Village / City / Street" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-3xl font-bold text-sm outline-none disabled:opacity-50" />
                                <div className="grid grid-cols-2 gap-4">
                                   <input disabled={formData.sameAsPresent} placeholder="District" value={formData.permDist} onChange={e => updateForm('permDist', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-xs disabled:opacity-50" />
                                   <input disabled={formData.sameAsPresent} placeholder="PIN" value={formData.permPin} onChange={e => updateForm('permPin', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-xs disabled:opacity-50" />
                                </div>
                             </div>
                          </div>
                       </div>

                       <div className="flex gap-4">
                          <button onClick={handleBack} className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest">Back</button>
                          <button onClick={handleNext} className="flex-[3] py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">Audit Academic Grid <ChevronRight size={14} className="ml-1" /></button>
                       </div>
                    </div>
                 )}

                 {/* STEP 3: ACADEMIC TABLE */}
                 {step === 3 && (
                    <div className="animate-slide-up space-y-10">
                       <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">4. Academic Merit Ledger</h2>
                       <div className="bg-white border-2 border-slate-200 rounded-[40px] overflow-hidden shadow-sm">
                          <div className="overflow-x-auto">
                             <table className="w-full text-left min-w-[900px]">
                                <thead>
                                   <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                      <th className="p-6">Examination</th>
                                      <th className="p-6">Board / University</th>
                                      <th className="p-6">School / College</th>
                                      <th className="p-6 text-center">Year</th>
                                      <th className="p-6 text-center">% / CGPA</th>
                                      <th className="p-6 text-center">Medium</th>
                                   </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                   {Object.entries(formData.academics).map(([key, row]) => (
                                      <tr key={key} className="hover:bg-slate-50/50">
                                         <td className="p-6 font-black text-slate-900 text-xs uppercase">{(row as any).exam}</td>
                                         <td className="p-4"><input value={(row as any).board} onChange={e => updateAcademic(key, 'board', e.target.value)} className="w-full px-4 py-3 bg-slate-50 rounded-xl text-xs font-bold outline-none focus:bg-white" placeholder="Board" /></td>
                                         <td className="p-4"><input value={(row as any).school} onChange={e => updateAcademic(key, 'school', e.target.value)} className="w-full px-4 py-3 bg-slate-50 rounded-xl text-xs font-bold outline-none focus:bg-white" placeholder="Institution" /></td>
                                         <td className="p-4 w-28"><input value={(row as any).year} onChange={e => updateAcademic(key, 'year', e.target.value)} className="w-full px-4 py-3 bg-slate-50 rounded-xl text-center text-xs font-bold outline-none focus:bg-white" placeholder="YYYY" /></td>
                                         <td className="p-4 w-28"><input value={(row as any).percent} onChange={e => updateAcademic(key, 'percent', e.target.value)} className="w-full px-4 py-3 bg-slate-50 rounded-xl text-center text-xs font-bold outline-none focus:bg-white" placeholder="8.5" /></td>
                                         <td className="p-4"><select value={(row as any).medium} onChange={e => updateAcademic(key, 'medium', e.target.value)} className="w-full px-3 py-3 bg-slate-50 rounded-xl text-xs font-bold outline-none">
                                            <option>English</option><option>Hindi</option><option>Regional</option>
                                         </select></td>
                                      </tr>
                                   ))}
                                </tbody>
                             </table>
                          </div>
                       </div>
                       <div className="flex gap-4">
                          <button onClick={handleBack} className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest">Back</button>
                          <button onClick={handleNext} className="flex-[3] py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">Course Allotment <ChevronRight size={14} className="ml-1" /></button>
                       </div>
                    </div>
                 )}

                 {/* STEP 4: COURSE & ENTRANCE */}
                 {step === 4 && (
                    <div className="animate-slide-up space-y-12">
                       <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">5 & 6. Course & Entrance</h2>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-6">
                             <h4 className="text-xs font-black text-[#003d7c] uppercase tracking-widest border-b border-slate-200 pb-3">Program Choice</h4>
                             <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                   <div className="space-y-2">
                                      <label className="text-[9px] font-black text-slate-400 uppercase">Degree Level</label>
                                      <select value={formData.programLevel} onChange={e => updateForm('programLevel', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold">
                                         <option>UG</option><option>PG</option><option>Ph.D</option><option>Diploma</option>
                                      </select>
                                   </div>
                                   <div className="space-y-2">
                                      <label className="text-[9px] font-black text-slate-400 uppercase">Mode</label>
                                      <select value={formData.studyMode} onChange={e => updateForm('studyMode', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold">
                                         <option>Regular</option><option>Part-Time</option>
                                      </select>
                                   </div>
                                </div>
                                <div className="space-y-2">
                                   <label className="text-[9px] font-black text-slate-400 uppercase">Department</label>
                                   <select value={formData.department} onChange={e => updateForm('department', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold">
                                      {departmentsList.map(d => <option key={d} value={d}>{d}</option>)}
                                   </select>
                                </div>
                                <div className="space-y-2">
                                   <label className="text-[9px] font-black text-slate-400 uppercase">Selected Program</label>
                                   <select value={formData.course1} onChange={e => updateForm('course1', e.target.value)} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold">
                                      {coursesList.map(c => <option key={c} value={c}>{c}</option>)}
                                   </select>
                                </div>
                                <DataField label="Session" value={formData.session} />
                             </div>
                          </div>
                          <div className="space-y-6">
                             <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest border-b border-slate-200 pb-3">Entrance Log</h4>
                             <div className="space-y-4">
                                <input value={formData.entranceName} onChange={e => updateForm('entranceName', e.target.value)} placeholder="Exam Name (JEE/CUET...)" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold" />
                                <div className="grid grid-cols-2 gap-4">
                                   <input value={formData.entranceRoll} onChange={e => updateForm('entranceRoll', e.target.value)} placeholder="Roll Number" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold" />
                                   <input value={formData.entranceScore} onChange={e => updateForm('entranceScore', e.target.value)} placeholder="Score / Percentile" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold" />
                                </div>
                             </div>
                          </div>
                       </div>
                       <div className="flex gap-4">
                          <button onClick={handleBack} className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest">Back</button>
                          <button onClick={handleNext} className="flex-[3] py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">Work & Research <ChevronRight size={14} className="ml-1" /></button>
                       </div>
                    </div>
                 )}

                 {/* STEP 5: WORK & RESEARCH */}
                 {step === 5 && (
                    <div className="animate-slide-up space-y-12">
                       <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">7 & 8. Experience & Research</h2>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-6">
                             <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-3">Work History</h4>
                             <div className="space-y-4">
                                <input value={formData.orgName} onChange={e => updateForm('orgName', e.target.value)} placeholder="Organization Name" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold" />
                                <div className="grid grid-cols-2 gap-4">
                                   <input value={formData.designation} onChange={e => updateForm('designation', e.target.value)} placeholder="Designation" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold" />
                                   <input value={formData.workExpMonths} onChange={e => updateForm('workExpMonths', e.target.value)} placeholder="Exp (Months)" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold" />
                                </div>
                             </div>
                          </div>
                          <div className="space-y-6">
                             <h4 className="text-xs font-black text-brand-600 uppercase tracking-widest border-b border-slate-200 pb-3">Research (Ph.D)</h4>
                             <div className="space-y-4">
                                <input value={formData.researchArea} onChange={e => updateForm('researchArea', e.target.value)} placeholder="Research Area" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold" />
                                <input value={formData.researchTitle} onChange={e => updateForm('researchTitle', e.target.value)} placeholder="Tentative Title" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl font-bold" />
                             </div>
                          </div>
                       </div>
                       <div className="flex gap-4">
                          <button onClick={handleBack} className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest">Back</button>
                          <button onClick={handleNext} className="flex-[3] py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">Campus Welfare <ChevronRight size={14} className="ml-1" /></button>
                       </div>
                    </div>
                 )}

                 {/* STEP 6: CAMPUS & MEDICAL */}
                 {step === 6 && (
                    <div className="animate-slide-up space-y-12">
                       <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">9, 10, 11. Logistics & Scholarship</h2>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-8">
                             <div className="bg-white p-8 rounded-[40px] border border-slate-200 space-y-6">
                                <h4 className="text-xs font-black text-red-600 uppercase tracking-widest flex items-center"><Stethoscope size={18} className="mr-2" /> Medical</h4>
                                <div className="flex items-center justify-between">
                                   <p className="text-[10px] font-black text-slate-400 uppercase">Disability?</p>
                                   <select value={formData.disability} onChange={e => updateForm('disability', e.target.value)} className="bg-slate-50 px-4 py-2 rounded-xl text-xs font-bold outline-none">
                                      <option>No</option><option>Yes</option>
                                   </select>
                                </div>
                                {formData.disability === 'Yes' && <input value={formData.disabilityDetail} onChange={e => updateForm('disabilityDetail', e.target.value)} placeholder="Detail & %" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold" />}
                             </div>
                             <div className="bg-white p-8 rounded-[40px] border border-slate-200 space-y-6">
                                <h4 className="text-xs font-black text-brand-600 uppercase tracking-widest flex items-center"><Landmark size={18} className="mr-2" /> Scholarship</h4>
                                <div className="flex items-center justify-between">
                                   <p className="text-[10px] font-black text-slate-400 uppercase">Apply?</p>
                                   <select value={formData.scholarshipReq} onChange={e => updateForm('scholarshipReq', e.target.value)} className="bg-slate-50 px-4 py-2 rounded-xl text-xs font-bold outline-none">
                                      <option>No</option><option>Yes</option>
                                   </select>
                                </div>
                                <input value={formData.annualIncome} onChange={e => updateForm('annualIncome', e.target.value)} placeholder="Annual Family Income" className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold" />
                             </div>
                          </div>
                          <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl">
                             <div className="relative z-10">
                                <h4 className="text-xs font-black text-blue-400 uppercase tracking-[0.3em] mb-10 flex items-center"><Building2 size={20} className="mr-3" /> Accommodation</h4>
                                <div className="space-y-8">
                                   <div className="flex justify-between items-center">
                                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Hostel</p>
                                      <select value={formData.hostelType} onChange={e => { updateForm('hostelReq', 'Yes'); updateForm('hostelType', e.target.value); }} className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-[10px] font-black uppercase">
                                         <option className="text-black">Boys</option><option className="text-black">Girls</option><option className="text-black">No</option>
                                      </select>
                                   </div>
                                   <div className="flex justify-between items-center">
                                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Food</p>
                                      <div className="flex bg-white/5 p-1 rounded-xl">
                                         {['Veg', 'Non-Veg'].map(f => (
                                            <button key={f} onClick={() => updateForm('foodPref', f)} className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase ${formData.foodPref === f ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-500'}`}>{f}</button>
                                         ))}
                                      </div>
                                   </div>
                                   <div className="flex justify-between items-center">
                                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Bus</p>
                                      <button onClick={() => updateForm('transportReq', formData.transportReq === 'Yes' ? 'No' : 'Yes')} className={`px-5 py-2 rounded-full text-[9px] font-black uppercase ${formData.transportReq === 'Yes' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-500'}`}>{formData.transportReq === 'Yes' ? 'Active' : 'Disabled'}</button>
                                   </div>
                                </div>
                             </div>
                          </div>
                       </div>
                       <div className="flex gap-4">
                          <button onClick={handleBack} className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest">Back</button>
                          <button onClick={handleNext} className="flex-[3] py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">Credential Upload <ChevronRight size={14} className="ml-1" /></button>
                       </div>
                    </div>
                 )}

                 {/* STEP 7: DOCUMENTS */}
                 {step === 7 && (
                    <div className="animate-slide-up space-y-12">
                       <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">12. Institutional Credentials</h2>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div onClick={() => photoInputRef.current?.click()} className="p-12 border-4 border-dashed border-slate-200 rounded-[56px] flex flex-col items-center justify-center bg-white cursor-pointer hover:border-brand-600 transition-all">
                             <input type="file" ref={photoInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload('photo', e)} />
                             {formData.photo ? <img src={formData.photo} className="h-48 w-40 object-cover rounded-[32px] mb-4" /> : <UserPlus size={48} className="text-slate-300" />}
                             <p className="text-[10px] font-black uppercase tracking-widest">Photo ID</p>
                          </div>
                          <div onClick={() => signInputRef.current?.click()} className="p-12 border-4 border-dashed border-slate-200 rounded-[56px] flex flex-col items-center justify-center bg-white cursor-pointer hover:border-brand-600 transition-all">
                             <input type="file" ref={signInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload('signature', e)} />
                             {formData.signature ? <img src={formData.signature} className="h-32 w-64 object-contain mb-4" /> : <Award size={48} className="text-slate-300" />}
                             <p className="text-[10px] font-black uppercase tracking-widest">Digital Sign</p>
                          </div>
                       </div>
                       <div className="flex gap-4">
                          <button onClick={handleBack} className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest">Back</button>
                          <button onClick={handleNext} className="flex-[3] py-5 bg-emerald-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl">Audit Full Dossier <ChevronRight size={14} className="ml-1" /></button>
                       </div>
                    </div>
                 )}

                 {/* STEP 8: FINAL AUDIT (COMPREHENSIVE PREVIEW) */}
                 {step === 8 && (
                    <div className="animate-slide-up space-y-10 pb-32">
                       <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-4">
                          <div>
                             <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Institutional Dossier Audit</h2>
                             <p className="text-slate-500 font-medium leading-none">Review all 13 points of your academic application before submission.</p>
                          </div>
                          <span className="px-5 py-2 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] animate-pulse">Preview Mode Active</span>
                       </div>

                       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                          {/* Main Data Column */}
                          <div className="lg:col-span-8 space-y-6">
                             {/* 01. Bio-Identity */}
                             <AuditSection title="01. Bio-Identity" id="01">
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                   <div className="w-28 h-36 rounded-2xl border-4 border-slate-50 shadow-md overflow-hidden shrink-0 bg-slate-100">
                                      {formData.photo ? <img src={formData.photo} className="w-full h-full object-cover" alt="Profile" /> : <User className="w-full h-full p-8 text-slate-200" />}
                                   </div>
                                   <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-10 flex-1">
                                      <DataField label="Full Name" value={formData.fullName} className="col-span-2" />
                                      <DataField label="Aadhar" value={formData.aadhar} />
                                      <DataField label="Father's Name" value={formData.fatherName} />
                                      <DataField label="Mother's Name" value={formData.motherName} />
                                      <DataField label="Guardian" value={formData.guardianName} />
                                      <DataField label="DOB / Age" value={`${formData.dob} (${formData.age} yrs)`} />
                                      <DataField label="Gender" value={formData.gender} />
                                      <DataField label="Marital" value={formData.maritalStatus} />
                                      <DataField label="Nationality" value={formData.nationality} />
                                      <DataField label="Category" value={formData.category} />
                                      <DataField label="Blood Group" value={formData.bloodGroup} />
                                   </div>
                                </div>
                             </AuditSection>

                             {/* 02 & 03. Communication & Residency */}
                             <AuditSection title="02 & 03. Communication & Residency Hub" id="02">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                   <div className="space-y-6">
                                      <DataField label="Institutional Email" value={formData.email} />
                                      <DataField label="Direct Mobile" value={formData.mobile} />
                                      <DataField label="WhatsApp Link" value={formData.whatsappEnabled} />
                                      <DataField label="Emergency Contact" value={`${formData.emergencyName} (${formData.emergencyRelation})`} />
                                      <DataField label="SOS Mobile" value={formData.emergencyMobile} />
                                   </div>
                                   <div className="space-y-6">
                                      <DataField label="Present Address" value={`${formData.presentStreet}, ${formData.presentDist}, ${formData.presentState} - ${formData.presentPin}`} />
                                      <div className="pt-4 mt-4 border-t border-slate-50">
                                         <DataField label="Permanent Address" value={formData.sameAsPresent ? 'SAME AS PRESENT' : `${formData.permStreet}, ${formData.permDist}, ${formData.permState} - ${formData.permPin}`} />
                                      </div>
                                   </div>
                                </div>
                             </AuditSection>

                             {/* 04. Academic merit Ledger */}
                             <AuditSection title="04. Academic Merit Records" id="03">
                                <div className="overflow-x-auto border rounded-2xl border-slate-100">
                                   <table className="w-full text-left">
                                      <thead className="bg-slate-50 text-[8px] font-black text-slate-400 uppercase tracking-widest">
                                         <tr>
                                            <th className="p-4">Examination</th>
                                            <th className="p-4">Board/University</th>
                                            <th className="p-4 text-center">Year</th>
                                            <th className="p-4 text-center">% Score</th>
                                         </tr>
                                      </thead>
                                      <tbody className="divide-y divide-slate-50 text-[10px] font-bold text-slate-700">
                                         {Object.entries(formData.academics).map(([k, v]) => (
                                            <tr key={k}>
                                               <td className="p-4 uppercase">{(v as any).exam}</td>
                                               <td className="p-4">{(v as any).board || '---'}</td>
                                               <td className="p-4 text-center">{(v as any).year || '---'}</td>
                                               <td className="p-4 text-center">{(v as any).percent || '---'}%</td>
                                            </tr>
                                         ))}
                                      </tbody>
                                   </table>
                                </div>
                             </AuditSection>
                          </div>

                          {/* Lateral Stats Column */}
                          <div className="lg:col-span-4 space-y-6">
                             {/* 05 & 06. Program & Entrance */}
                             <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden shadow-xl">
                                <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">05 & 06. Allotment</h3>
                                <div className="space-y-6">
                                   <DataField label="Department" value={formData.department} className="text-white" />
                                   <DataField label="Applied Program" value={formData.course1} className="text-white" />
                                   <DataField label="Level / Mode" value={`${formData.programLevel} / ${formData.studyMode}`} className="text-white" />
                                   <DataField label="Session" value={formData.session} className="text-white" />
                                   <DataField label="Entrance Exam" value={formData.entranceName || 'EXEMPTED'} className="text-white" />
                                   <DataField label="Score / Percentile" value={formData.entranceScore || 'N/A'} className="text-white" />
                                </div>
                                <ShieldCheck className="absolute bottom-[-10px] right-[-10px] text-white/5" size={100} />
                             </div>

                             {/* 07 & 08. Professional */}
                             <AuditSection title="07 & 08. History" id="04">
                                <div className="space-y-6">
                                   <DataField label="Total Experience" value={formData.workExpMonths ? `${formData.workExpMonths} Months` : 'FRESH'} />
                                   <DataField label="Research Area" value={formData.researchArea || 'NOT APPLICABLE'} />
                                </div>
                             </AuditSection>

                             {/* 09, 10, 11. Logistics */}
                             <AuditSection title="09 - 11. Campus Lifecycle" id="05">
                                <div className="grid grid-cols-2 gap-6">
                                   <DataField label="Disability" value={formData.disability} />
                                   <DataField label="Scholarship" value={formData.scholarshipReq} />
                                   <DataField label="Hostel Plan" value={formData.hostelReq === 'Yes' ? formData.hostelType : 'NO'} />
                                   <DataField label="Transport" value={formData.transportReq === 'Yes' ? 'YES' : 'NO'} />
                                   <DataField label="Food Pref" value={formData.foodPref} className="col-span-2" />
                                </div>
                             </AuditSection>

                             {/* 12. Documents */}
                             <AuditSection title="12. Evidence Vault" id="06">
                                <div className="grid grid-cols-2 gap-2">
                                   {formData.docsUploaded.map(doc => (
                                      <div key={doc} className="flex items-center text-[8px] font-black uppercase text-slate-400">
                                         <CheckCircle2 size={10} className="mr-1 text-emerald-500" /> {doc}
                                      </div>
                                   ))}
                                </div>
                             </AuditSection>

                             {/* 13. Declaration */}
                             <div className="bg-brand-600 rounded-[40px] p-8 text-white relative overflow-hidden shadow-2xl">
                                <h3 className="text-xs font-black uppercase tracking-widest mb-6">13. Confirmation</h3>
                                <label className="flex items-start space-x-3 cursor-pointer mb-8">
                                   <input type="checkbox" checked={formData.agreed} onChange={e => updateForm('agreed', e.target.checked)} className="w-5 h-5 accent-slate-900 mt-1" />
                                   <span className="text-[10px] font-bold uppercase leading-relaxed opacity-80">I certify the veracity of all 13 sections and authorize institutional synchronization.</span>
                                </label>
                                <div className="pt-6 border-t border-white/20 flex flex-col items-center">
                                   <div className="w-full h-20 bg-white/10 rounded-2xl flex items-center justify-center p-2 mb-2 border border-white/10">
                                      {formData.signature ? <img src={formData.signature} className="max-h-full brightness-0 invert" alt="Sign" /> : <p className="text-[8px] font-black uppercase opacity-30">Key Missing</p>}
                                   </div>
                                   <p className="text-[9px] font-black uppercase tracking-widest text-brand-100">Digital Identity Finalized</p>
                                </div>
                             </div>
                          </div>
                       </div>

                       {/* Final Action Bar */}
                       <div className="flex gap-4 pt-10 border-t border-slate-100">
                          <button onClick={handleBack} className="flex-1 py-5 bg-white border-2 border-slate-200 text-slate-400 rounded-3xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all">Modify Segments</button>
                          <Button 
                            onClick={handleFinalSubmit} 
                            isLoading={isLoading} 
                            disabled={!formData.agreed}
                            className={`flex-[2] py-5 ${formData.agreed ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-300 cursor-not-allowed'} text-white rounded-3xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl transition-all`}
                          >
                            AUTHORIZE & SYNCHRONIZE DOSSIER
                          </Button>
                       </div>
                    </div>
                 )}
              </div>
           </div>
        </main>
      )}

      <footer className="bg-white border-t border-slate-100 py-12 px-6 text-center print:hidden shrink-0">
         <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">© 2026 {assets.universityName.toUpperCase()} • RANCHI, JHARKHAND • ERP v4.8.5</p>
      </footer>
    </div>
  );
};

export default AdmissionsPortal;
