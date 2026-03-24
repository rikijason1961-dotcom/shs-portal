
import React, { useState } from 'react';
import { MessageCircle, Send, Search, User, CheckCheck, Clock, MoreVertical, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Messages: React.FC = () => {
  const { user } = useAuth();
  const [selectedFaculty, setSelectedFaculty] = useState<any>(null);

  const contacts = [
    { id: 'f1', name: 'Dr. Rajesh Kumar', dept: 'CSE', status: 'Online', lastMsg: 'Please check the DSA notes.', time: '10:45 AM' },
    { id: 'f2', name: 'Prof. Anita Sharma', dept: 'Maths', status: 'Offline', lastMsg: 'Assignment deadline is tomorrow.', time: 'Yesterday' },
    { id: 'f3', name: 'Dr. Sanjay Sinha', dept: 'Software Eng.', status: 'Away', lastMsg: 'Good luck with the project.', time: 'Oct 20' },
  ];

  const messages = [
    { role: 'faculty', text: 'Hello! Have you reviewed the implementation for the Red-Black tree?', time: '10:40 AM' },
    { role: 'student', text: 'Yes Sir, I am currently working on the deletion algorithm.', time: '10:42 AM' },
    { role: 'faculty', text: 'Great. Let me know if you face any complexity issues.', time: '10:45 AM' },
  ];

  return (
    <div className="h-[calc(100vh-64px)] p-5 animate-fade-in flex flex-col">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 flex-1 flex overflow-hidden">
        {/* Contact List - Tightened */}
        <div className="w-72 border-r border-slate-100 flex flex-col bg-slate-50/50">
          <div className="p-5">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-5">Faculty Hub</h2>
            <div className="relative">
              <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search identity..." className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-bold outline-none shadow-sm" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-3 space-y-1.5 custom-scrollbar">
            {contacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => setSelectedFaculty(contact)}
                className={`w-full p-3 rounded-2xl transition-all text-left flex items-center space-x-3 ${selectedFaculty?.id === contact.id ? 'bg-white shadow-sm border border-slate-200' : 'hover:bg-white/50 border border-transparent'}`}
              >
                <div className="relative">
                  <div className="w-9 h-9 bg-slate-200 rounded-xl flex items-center justify-center text-slate-500 text-xs font-black uppercase">
                    {contact.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 border-2 border-white rounded-full ${contact.status === 'Online' ? 'bg-emerald-500' : contact.status === 'Away' ? 'bg-orange-400' : 'bg-slate-300'}`}></div>
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-black text-slate-900 truncate uppercase">{contact.name.split(' ')[1]}</span>
                    <span className="text-[8px] font-bold text-slate-400">{contact.time}</span>
                  </div>
                  <p className="text-[9px] font-bold text-slate-500 truncate mt-0.5">{contact.lastMsg}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area - Tightened */}
        {selectedFaculty ? (
          <div className="flex-1 flex flex-col bg-white">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/20">
              <div className="flex items-center space-x-3">
                 <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 font-black text-[10px]">
                    {selectedFaculty.name.charAt(0)}
                 </div>
                 <div>
                    <h3 className="text-xs font-black text-slate-900 leading-none uppercase">{selectedFaculty.name}</h3>
                    <p className="text-[8px] font-black text-emerald-500 mt-1 uppercase tracking-widest">{selectedFaculty.dept} • {selectedFaculty.status}</p>
                 </div>
              </div>
              <button className="p-2 text-slate-300 hover:text-slate-900"><MoreVertical size={16} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#f8fafc]/30">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] rounded-2xl px-5 py-3 shadow-sm border ${msg.role === 'student' ? 'bg-slate-900 text-white border-slate-900 rounded-tr-none' : 'bg-white text-slate-800 border-slate-100 rounded-tl-none'}`}>
                    <p className="text-xs font-medium leading-relaxed">{msg.text}</p>
                    <div className={`flex items-center justify-end space-x-1 mt-1.5 ${msg.role === 'student' ? 'text-white/40' : 'text-slate-400'}`}>
                       <span className="text-[8px] font-black uppercase">{msg.time}</span>
                       {msg.role === 'student' && <CheckCheck size={10} />}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100">
               <div className="bg-white p-1.5 rounded-2xl border border-slate-200 flex items-center shadow-sm">
                  <input type="text" placeholder="Academic prompt..." className="flex-1 px-4 py-2 outline-none text-[11px] font-bold bg-transparent" />
                  <button className="w-10 h-10 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center shadow-lg">
                    <Send size={14} />
                  </button>
               </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-10 bg-white">
             <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-slate-200">
                <MessageCircle size={32} />
             </div>
             <h3 className="text-sm font-black text-slate-900 mb-2 uppercase tracking-widest">Internal Collaboration Hub</h3>
             <p className="text-[10px] font-bold text-slate-400 max-w-xs uppercase leading-relaxed">Select a faculty peer or student from the registry to initiate secure institutional communication.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
