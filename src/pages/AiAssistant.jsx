import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, MessageSquare, Zap, Clock, ChevronRight, Hash, Terminal } from 'lucide-react';

export default function AiAssistant() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: 'Hello! I am your AI Study Assistant. How can I help you today?', time: 'Just now' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const starterQuestions = [
    "Explain Quantum Physics like I'm 5",
    "How to solve quadratic equations?",
    "Summary of the French Revolution",
    "Best way to learn React hooks"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), role: 'user', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMsg = { 
        id: Date.now() + 1, 
        role: 'ai', 
        text: `That's a great question about "${text}". As your study assistant, I'd explain that this involves complex concepts but can be simplified into core building blocks...`, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 flex flex-col max-w-5xl mx-auto">
      <div className="flex-1 card flex flex-col overflow-hidden border-[var(--border)] shadow-2xl relative bg-surface-100 dark:bg-surface-900">
        {/* Header */}
        <div className="p-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--glass-bg)] backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center text-white shadow-lg animate-float">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--text)] flex items-center gap-2">
                AI Study Assistant <Sparkles className="w-3 h-3 text-[var(--accent)]" />
              </h2>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs text-[var(--text-muted)]">Always Online & Ready</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 text-[var(--text-muted)]">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        {/* Message Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth"
          style={{ minHeight: '400px' }}
        >
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-slide-up`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-[var(--accent-bg)] text-[var(--accent)]' : 'bg-[var(--hover-bg)] text-[var(--text)]'}`}>
                {msg.role === 'ai' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
              </div>
              <div className={`max-w-[80%] space-y-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'ai' 
                    ? 'bg-[var(--glass-bg)] border border-[var(--border)] text-[var(--text)] rounded-tl-none' 
                    : 'bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent-glow)] rounded-tr-none'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[10px] text-[var(--text-muted)] block px-1">{msg.time}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start gap-3 animate-pulse">
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-bg)] text-[var(--accent)] flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-[var(--glass-bg)] border border-[var(--border)] p-4 rounded-2xl rounded-tl-none flex gap-1">
                <div className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </div>

        {/* Shortcuts */}
        <div className="px-4 py-3 border-t border-[var(--border)] bg-surface-50 dark:bg-surface-800/10 overflow-x-auto">
          <div className="flex gap-2 whitespace-nowrap pb-1 no-scrollbar">
            {starterQuestions.map((q, i) => (
              <button 
                key={i} 
                onClick={() => handleSend(q)}
                className="px-3 py-1.5 rounded-full text-xs bg-[var(--hover-bg)] text-[var(--text-secondary)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all flex items-center gap-1.5 shrink-0"
              >
                <Hash className="w-3 h-3" /> {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-[var(--border)] bg-[var(--glass-bg)] backdrop-blur-md">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1 group">
              <Terminal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] group-focus-within:text-[var(--accent)] transition-colors" />
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about your studies..."
                className="input-field pl-10 pr-4 py-3 text-sm"
              />
            </div>
            <button 
              type="submit"
              disabled={!input.trim()}
              className="w-12 h-12 bg-[var(--accent)] text-white rounded-xl flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed group shadow-[var(--accent-glow)]"
            >
              <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </form>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-4 flex items-center justify-center gap-6 text-[var(--text-muted)]">
        <div className="flex items-center gap-1.5 text-xs text-secondary-500">
           <Zap className="w-3 h-3 text-amber-400" /> Powered by EduVerse-AI 4.0
        </div>
        <div className="flex items-center gap-1.5 text-xs">
           <MessageSquare className="w-3 h-3" /> Real-time instant responses
        </div>
      </div>
    </div>
  );
}
