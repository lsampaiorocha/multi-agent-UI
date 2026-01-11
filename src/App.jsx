import { useState, useEffect, useRef } from 'react';
import {
  Bot,
  Activity,
  Clock,
  Send,
  Mail,
  Globe,
  ChevronRight,
  ChevronLeft,
  CheckCircle2
} from 'lucide-react';
import './App.css';

// Mock Data
const INITIAL_AGENTS = [
  { id: 'coordinator', name: 'Coordinator', role: 'Orchestrator', status: 'idle', icon: Bot },
  { id: 'monitor', name: 'Web Monitor', role: 'Researcher', status: 'idle', icon: Globe },
  { id: 'scheduler', name: 'Scheduler', role: 'Planner', status: 'idle', icon: Clock },
  { id: 'mailer', name: 'Mailer', role: 'Communication', status: 'idle', icon: Mail },
];

const INITIAL_MESSAGES = [
  {
    id: 1,
    type: 'system',
    content: 'Welcome to Team of Agents (ToA). I am your Coordinator.',
    timestamp: new Date().toISOString()
  },
];

function App() {
  const [agents, setAgents] = useState(INITIAL_AGENTS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputObj, setInputObj] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputObj.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      type: 'user',
      content: inputObj,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputObj('');

    // Simulate Coordinator thinking
    setTimeout(() => {
      setAgents(prev => prev.map(a => a.id === 'coordinator' ? { ...a, status: 'working' } : a));

      const coordMsg = {
        id: Date.now() + 1,
        type: 'ai',
        sender: 'Coordinator',
        content: "I'll handle that for you. I'm checking with the specialized agents now.",
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, coordMsg]);

      // Simulate Delegation
      setTimeout(() => {
        setAgents(prev => prev.map(a => ['monitor', 'scheduler'].includes(a.id) ? { ...a, status: 'working' } : a));
      }, 1500);

    }, 1000);
  };

  return (
    <div className="flex h-full w-full bg-slate-100 overflow-hidden">
      {/* Sidebar - explicit width utility or inline style if needed, but using width classes from CSS */}
      <aside
        className={`flex-col bg-white border-r border-slate-200 transition-all ${isSidebarOpen ? 'w-sidebar' : 'w-[70px]'}`}
        style={{ width: isSidebarOpen ? '280px' : '70px', transition: 'width 0.3s ease' }}
      >
        <div className="h-[64px] flex items-center justify-between px-4 border-b border-slate-100">
          {isSidebarOpen && <span className="font-semibold text-slate-800">Active Agents</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-slate-100 rounded-md text-slate-500">
            {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {agents.map((agent) => {
            const Icon = agent.icon;
            return (
              <div
                key={agent.id}
                className={`flex items-center p-3 rounded-lg transition-colors mb-2 ${agent.status === 'working' ? 'bg-indigo-50 border border-indigo-100' : 'bg-white border-none'
                  }`}
              >
                <div className={`relative p-2 rounded-md ${agent.status === 'working' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                  <Icon size={20} />
                  {agent.status === 'working' && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 animate-ping"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                    </span>
                  )}
                </div>

                {isSidebarOpen && (
                  <div className="ml-3 overflow-hidden">
                    <p className={`text-sm font-medium ${agent.status === 'working' ? 'text-indigo-900' : 'text-slate-700'}`}>
                      {agent.name}
                    </p>
                    <p className="text-xs text-slate-500 capitalize">{agent.status}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-full min-w-0">
        {/* Header */}
        <header className="h-[64px] bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10 flex-shrink-0">
          <div>
            <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Activity className="text-indigo-600" size={24} />
              Team of Agents
            </h1>
            <p className="text-xs text-slate-500">One conversation. Many specialized agents.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-100 flex items-center gap-1">
              <CheckCircle2 size={12} /> System Online
            </span>
          </div>
        </header>

        {/* Chat Area - Centered Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 scroll-smooth bg-slate-50">
          <div className="max-w-3xl mx-auto w-full">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex mb-4 ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div
                  className={`relative max-w-[85%] rounded-2xl p-5 shadow-sm text-base ${msg.type === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-none'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                    }`}
                >
                  {msg.sender && (
                    <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider opacity-90">
                      <Bot size={14} /> {msg.sender}
                    </div>
                  )}
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  <span className={`text-xs mt-2 block opacity-70`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area - Prominent and Centered */}
        <div className="p-6 bg-white border-t border-slate-200 z-20">
          <div className="max-w-3xl mx-auto w-full">
            <form onSubmit={handleSendMessage} className="relative flex items-end gap-2 bg-slate-50 p-2 rounded-3xl border border-slate-300 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={inputObj}
                  onChange={(e) => setInputObj(e.target.value)}
                  placeholder="Message Team of Agents..."
                  className="w-full pl-4 pr-4 py-4 bg-transparent border-none focus-outline-none text-slate-800 placeholder:text-slate-500 text-lg"
                  style={{ outline: 'none' }}
                  autoFocus
                />
              </div>
              <button
                type="submit"
                disabled={!inputObj.trim()}
                className="mb-2 mr-2 p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm flex-shrink-0"
              >
                <Send size={20} />
              </button>
            </form>
            <p className="text-center text-xs text-slate-400 mt-3 font-medium">
              ToA can verify, schedule, monitor, and email for you.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
