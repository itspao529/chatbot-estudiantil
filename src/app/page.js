'use client'; // Importante para usar estados en Next.js
import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Bot, User } from 'lucide-react';
import { findBestResponse } from '../utils/chatbotLogic';

export default function Home() {
  const [messages, setMessages] = useState([
    { text: "¡Hola! Soy tu asistente académico. ¿En qué puedo ayudarte hoy?", sender: 'bot' }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    
    // Respuesta del bot
    const botReply = { text: findBestResponse(input), sender: 'bot' };
    setTimeout(() => {
      setMessages(prev => [...prev, botReply]);
    }, 600);

    setInput("");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col h-[600px] border border-gray-200">
        
        {/* Header */}
        <div className="bg-blue-700 p-4 text-white flex items-center gap-3">
          <Bot className="w-6 h-6" />
          <h1 className="font-semibold">Soporte Estudiantil</h1>
        </div>

        {/* Chat */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${
                m.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-gray-100 text-gray-800 rounded-tl-none'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-4 border-t flex gap-2">
          <input 
            className="flex-1 border rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="Escribe tu duda..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </main>
  );
}