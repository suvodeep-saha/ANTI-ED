import { useState } from 'react';
import { Send, Users, FileText, StickyNote, Mic, MicOff, Video, VideoOff, Monitor, Smile, Circle, ChevronRight } from 'lucide-react';

const participants = [
  { name: 'Suvodeep', status: 'online', avatar: 'S', color: 'from-violet-500 to-indigo-500', speaking: true },
  { name: 'Priya S.', status: 'online', avatar: 'P', color: 'from-cyan-500 to-blue-500', speaking: false },
  { name: 'Arghya Das', status: 'online', avatar: 'A', color: 'from-emerald-500 to-teal-500', speaking: false },
  { name: 'Priya S.', status: 'online', avatar: 'S', color: 'from-pink-500 to-rose-500', speaking: false },
  { name: 'Suvodeep', status: 'away', avatar: 'R', color: 'from-amber-500 to-orange-500', speaking: false },
];

const chatMessages = [
  { sender: 'Soumi S.', text: 'Has anyone solved question 5?', time: '2:15 PM', own: false },
  { sender: 'Arjun P.', text: 'Yes! Use dynamic programming for that.', time: '2:16 PM', own: false },
  { sender: 'Suvodeep p.', text: 'I can share my DP notes. Let me upload.', time: '2:17 PM', own: true },
  { sender: 'Arghya Das', text: 'That would be so helpful! 🙏', time: '2:18 PM', own: false },
  { sender: 'Priya S.', text: 'Should we focus on greedy for the exam?', time: '2:20 PM', own: false },
  { sender: 'Suvodeep', text: 'Absolutely. Adding that to shared notes.', time: '2:21 PM', own: true },
];

export default function StudyRoom() {
  const [message, setMessage] = useState('');
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(false);
  const [notes, setNotes] = useState('## DSA Revision Notes\n\n1. ✅ Arrays & Strings\n2. ✅ Linked Lists\n3. 🔄 Binary Trees\n4. ⬜ Dynamic Programming\n5. ⬜ Greedy Algorithms\n6. ⬜ Graph Algorithms');

  return (
    <div className="min-h-screen pt-20 pb-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="card mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">📚 DSA Study Group</h1>
              <span className="badge-success">Live</span>
            </div>
            <p className="text-sm text-surface-200/50 mt-1">Exam Prep • Started 45 min ago</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setMicOn(!micOn)} className={`p-2.5 rounded-xl transition-all ${micOn ? 'bg-primary-600/20 text-primary-400' : 'bg-red-500/20 text-red-400'}`}>
              {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
            <button onClick={() => setVideoOn(!videoOn)} className={`p-2.5 rounded-xl transition-all ${videoOn ? 'bg-primary-600/20 text-primary-400' : 'bg-red-500/20 text-red-400'}`}>
              {videoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>
            <button className="p-2.5 bg-primary-600/20 text-primary-400 rounded-xl"><Monitor className="w-5 h-5" /></button>
            <button className="p-2.5 bg-red-500/20 text-red-400 rounded-xl font-semibold text-sm px-4">Leave</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4" style={{ minHeight: 'calc(100vh - 220px)' }}>
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="card flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2"><FileText className="w-5 h-5 text-primary-400" /><span className="font-semibold text-white text-sm">DSA_Notes_Ch4.pdf</span></div>
                <button className="text-xs text-primary-400 flex items-center gap-1">Change <ChevronRight className="w-3 h-3" /></button>
              </div>
              <div className="flex-1 bg-surface-800/50 rounded-xl border border-primary-500/10 flex items-center justify-center min-h-[200px]">
                <div className="text-center p-8">
                  <FileText className="w-16 h-16 text-primary-500/30 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">PDF Viewer</h3>
                  <p className="text-surface-200/40 text-sm mb-4">Dynamic Programming Basics (Page 12/45)</p>
                  <div className="flex items-center justify-center gap-4">
                    <button className="btn-secondary text-sm py-2 px-4">← Prev</button>
                    <span className="text-surface-200/50 text-sm">12 / 45</span>
                    <button className="btn-primary text-sm py-2 px-4">Next →</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <StickyNote className="w-5 h-5 text-amber-400" /><span className="font-semibold text-white text-sm">Shared Notes</span>
                <span className="badge-warning text-[10px]">Everyone can edit</span>
              </div>
              <textarea className="w-full h-40 bg-surface-800/50 border border-primary-500/10 rounded-xl p-4 text-surface-200/80 text-sm font-mono resize-none focus:outline-none focus:border-primary-500/30" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2"><Users className="w-5 h-5 text-primary-400" /><span className="font-semibold text-white text-sm">Participants</span></div>
                <span className="badge-primary text-[10px]">{participants.length}</span>
              </div>
              <div className="space-y-2">
                {participants.map((p) => (
                  <div key={p.name} className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg hover:bg-surface-700/30">
                    <div className="relative">
                      <div className={`w-8 h-8 bg-gradient-to-br ${p.color} rounded-lg flex items-center justify-center text-white font-bold text-xs`}>{p.avatar}</div>
                      <Circle className={`w-2.5 h-2.5 absolute -bottom-0.5 -right-0.5 ${p.status === 'online' ? 'text-emerald-400 fill-emerald-400' : 'text-amber-400 fill-amber-400'}`} />
                    </div>
                    <span className="text-sm text-white flex-1 truncate">{p.name}</span>
                    {p.speaking && <div className="flex items-center gap-0.5"><div className="w-1 h-3 bg-emerald-400 rounded-full animate-pulse" /><div className="w-1 h-4 bg-emerald-400 rounded-full animate-pulse" style={{animationDelay:'0.1s'}} /><div className="w-1 h-2 bg-emerald-400 rounded-full animate-pulse" style={{animationDelay:'0.2s'}} /></div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="card flex-1 flex flex-col min-h-[300px]">
              <span className="font-semibold text-white text-sm mb-3">💬 Chat</span>
              <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex flex-col ${msg.own ? 'items-end' : 'items-start'}`}>
                    {!msg.own && <span className="text-[10px] text-primary-400 font-medium mb-0.5">{msg.sender}</span>}
                    <div className={`px-3 py-2 rounded-xl text-sm max-w-[85%] ${msg.own ? 'bg-primary-600/30 text-primary-100 rounded-br-sm' : 'bg-surface-700/50 text-surface-200/80 rounded-bl-sm'}`}>{msg.text}</div>
                    <span className="text-[10px] text-surface-200/30 mt-0.5">{msg.time}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-surface-200/40 hover:text-surface-200/70"><Smile className="w-4 h-4" /></button>
                <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message..." className="flex-1 bg-surface-800/50 border border-primary-500/10 rounded-lg px-3 py-2 text-sm text-white placeholder-surface-200/30 focus:outline-none focus:border-primary-500/30" />
                <button className="p-2 text-primary-400 hover:text-primary-300"><Send className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
