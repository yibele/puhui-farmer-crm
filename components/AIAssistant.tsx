import React, { useState, useRef, useEffect } from 'react';
import { generateAIResponse } from '../services/geminiService';
import { ChatMessage, Farmer } from '../types';
import { Send, Bot, Loader2, Sparkles, User } from 'lucide-react';

interface AIAssistantProps {
  farmers: Farmer[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ farmers }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '你好！我是普惠智能助手。您可以问我关于农户数据、收购趋势的问题。', timestamp: new Date() }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const context = `
      Current Farmer Count: ${farmers.length}.
      Active Farmers: ${farmers.filter(f => f.status === 'active').length}.
      Sample Farmer Names: ${farmers.slice(0, 3).map(f => f.name).join(', ')}.
      Total Acreage Managed: ${farmers.reduce((acc, f) => acc + f.acreage, 0)} Mu.
    `;

    const responseText = await generateAIResponse(userMsg.text, context);
    
    setMessages(prev => [...prev, {
      role: 'model',
      text: responseText,
      timestamp: new Date()
    }]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
      {/* AI Header */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none"></div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pt-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'model' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'
            }`}>
              {msg.role === 'model' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
            </div>

            {/* Bubble */}
            <div className={`max-w-[80%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-sm' 
                : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2">
             <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
             </div>
             <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-sm flex items-center gap-2">
               <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
               <span className="text-xs text-gray-400">分析数据中...</span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-gray-50 m-2 rounded-3xl flex items-center gap-2 border border-gray-200">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="问点什么..."
          className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-2"
        />
        <button 
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="p-2 bg-emerald-600 text-white rounded-full disabled:opacity-50 disabled:bg-gray-400 shadow-md"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AIAssistant;