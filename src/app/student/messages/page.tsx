"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Send } from "lucide-react";

export default function MessagesPage() {
  const router = useRouter();
  const [messages, setMessages] = useState([
    { sender: "Dr. Sarah Jenkins", text: "Hi! Looking forward to our session tomorrow. Please bring your calculus textbook.", time: "10:42 AM", isMine: false },
    { sender: "Me", text: "Will do. Are we focusing on chain rule?", time: "10:45 AM", isMine: true },
    { sender: "Dr. Sarah Jenkins", text: "Yes, exactly! We will start with a review then hit chain rules.", time: "10:47 AM", isMine: false },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages([...messages, { sender: "Me", text: "You: " + input, time: "Just now", isMine: true }]);
    setInput("");
    
    // Simulate auto-reply
    setTimeout(() => {
        setMessages(prev => [...prev, { 
            sender: "Dr. Sarah Jenkins", 
            text: "Thanks for the message! I will review this before our next session.", 
            time: "Just now", 
            isMine: false 
        }]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background p-8 flex flex-col items-center">
      <div className="w-full max-w-3xl h-[80vh] glass-panel border border-primary/10 flex flex-col shadow-sm rounded-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-surface-bright border-b border-primary/10 p-4 flex items-center gap-4 shrink-0">
          <button onClick={() => router.back()} className="text-surface-tint hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5"/>
          </button>
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">SJ</div>
          <div>
             <div className="font-bold text-primary">Dr. Sarah Jenkins</div>
             <div className="text-xs text-surface-tint flex items-center gap-1">
                 <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span> Online
             </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4 bg-background/50">
           {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col max-w-[70%] ${msg.isMine ? 'self-end items-end' : 'self-start items-start'}`}>
                 <div className={`p-3 rounded-2xl ${msg.isMine ? 'bg-primary text-white rounded-tr-sm' : 'bg-surface-bright text-primary border border-primary/10 rounded-tl-sm'}`}>
                    {msg.text}
                 </div>
                 <div className="text-[10px] text-surface-tint mt-1 mx-1">{msg.time}</div>
              </div>
           ))}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="bg-surface-bright border-t border-primary/10 p-4 shrink-0 flex items-center gap-2">
            <input 
              type="text" 
              placeholder="Type a message..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 bg-surface-low border border-primary/10 px-4 py-3 rounded-full text-primary placeholder-surface-tint focus:outline-none focus:border-primary/30"
            />
            <button type="submit" className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white hover:scale-105 transition-transform flex-shrink-0 shadow-sm">
                <Send className="w-5 h-5 ml-1"/>
            </button>
        </form>

      </div>
    </div>
  );
}
