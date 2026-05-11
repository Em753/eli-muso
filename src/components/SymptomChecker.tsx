import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, AlertCircle, RefreshCw, ChevronRight } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'bot';
  content: string;
}

export default function SymptomChecker() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction: `You are MindReliefs AI, a friendly and accurate symptom checker assistant. 
          Goal: Provide health insights based on symptoms, but MUST include a clear medical disclaimer in every response. 
          Instructions:
          1. Ask clarifying questions if symptoms are vague (duration, severity, etc.).
          2. Suggest possible causes but state they are not a diagnosis.
          3. Recommend consulting a professional.
          4. If it sounds like an emergency (chest pain, severe breathing issues), immediately advise calling emergency services.
          5. Keep formatting clean with bullet points.
          6. Use a professional, calm, and empathetic tone.
          7. Disclaimer: "Disclaimer: I am an AI, not a doctor. This tool is for informational purposes only and does not substitute professional medical advice, diagnosis, or treatment."`,
        },
      });

      const botMessage = response.text || "I'm sorry, I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: 'bot', content: botMessage }]);
    } catch (err) {
      setError("Failed to connect to the AI service. Please check your connection.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[650px] w-full max-w-3xl mx-auto border border-slate-800/60 rounded-[2.5rem] bg-[#0f1117] shadow-2xl overflow-hidden" id="symptom-checker">
      {/* Header */}
      <div className="bg-[#161922] px-8 py-6 flex items-center justify-between border-b border-slate-800/50">
        <div className="flex items-center gap-4">
          <div className="bg-teal-500/10 p-2.5 rounded-2xl">
            <Bot className="text-teal-400 w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-serif text-lg tracking-tight">Diagnostic Core</h3>
            <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest leading-none mt-1">Symptom Analysis v2.4</p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([])}
          className="text-slate-600 hover:text-teal-400 transition-colors p-2 hover:bg-teal-500/5 rounded-xl"
          title="Reset Session"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-[#0f1117]">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-8">
            <div className="w-20 h-20 bg-teal-500/5 rounded-[2rem] flex items-center justify-center text-teal-400 border border-teal-500/10">
              <Bot size={40} />
            </div>
            <div className="space-y-3">
              <h4 className="text-white font-serif text-2xl tracking-tight">How may we assist you?</h4>
              <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed font-medium">
                Describe your symptoms in technical or conversational detail. Our AI will analyze the patterns for clinical insights.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {["Chronic headache for 3 days", "Mild fever with persistent cough", "Joint rigidity post-activity"].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="px-5 py-2.5 bg-[#161922] border border-slate-800 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-teal-400 hover:border-teal-500/30 transition-all shadow-sm"
                >
                  {suggestion} <ChevronRight size={14} className="inline ml-1" />
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`p-2 rounded-xl flex-shrink-0 border ${msg.role === 'user' ? 'bg-teal-500 border-teal-400 text-slate-900' : 'bg-[#161922] border-slate-800 text-teal-400 shadow-sm'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div 
                  className={`px-6 py-4 rounded-[1.5rem] text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-teal-500 text-slate-900 font-bold rounded-tr-none' 
                      : 'bg-[#161922] border border-slate-800 text-slate-300 shadow-xl rounded-tl-none prose prose-teal prose-sm prose-invert'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-[#161922] border border-slate-800 rounded-[1.5rem] p-5 flex gap-2.5 shadow-xl">
              <span className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce" />
              <span className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </motion.div>
        )}
        
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-950/20 text-red-400 text-[10px] font-bold uppercase tracking-widest rounded-2xl border border-red-500/20">
            <AlertCircle size={16} />
            {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-6 bg-[#161922] border-t border-slate-800/50">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search primary symptom..."
            disabled={isLoading}
            className="w-full bg-[#0a0c10] border border-slate-800 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-teal-500 transition-all pr-14 text-white placeholder:text-slate-600 font-medium"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-teal-500 text-slate-900 rounded-xl hover:bg-teal-400 disabled:opacity-30 disabled:bg-slate-800 disabled:text-slate-500 transition-all shadow-xl active:scale-95"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-center mt-4 text-slate-600 font-bold uppercase tracking-widest italic opacity-60">
          Emergency required? Call local services immediately.
        </p>
      </form>
    </div>
  );
}
