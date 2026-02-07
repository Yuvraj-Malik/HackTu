import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Mic, Bot, Loader2 } from 'lucide-react';
import { getGeminiResponse } from '../utils/gemini'; // Ensure you created this file!

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Namaste! I am Kisan Mitra. Ask me about your crop, soil, or weather.", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const messagesEndRef = useRef(null);

  // --- AUTO SCROLL TO BOTTOM ---
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  // --- SEND MESSAGE LOGIC ---
  const handleSend = async () => {
    if (!input.trim()) return;

    const userText = input;
    setInput(''); // Clear input immediately

    // 1. Add User Message
    setMessages(prev => [...prev, { text: userText, sender: 'user' }]);
    setIsTyping(true);

    try {
      // 2. Get User Profile (Context)
      const profile = JSON.parse(localStorage.getItem('userProfile') || '{}');
      
      // 3. Call Gemini API
      const aiResponse = await getGeminiResponse(userText, profile);
      
      // 4. Add Bot Message
      setMessages(prev => [...prev, { text: aiResponse, sender: 'bot' }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { text: "Sorry, I am having trouble connecting to the internet.", sender: 'bot' }]);
    } finally {
      setIsTyping(false);
    }
  };

  // --- VOICE INPUT LOGIC ---
  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Voice input is not supported in this browser. Please use Chrome.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-IN'; // You can change to 'hi-IN' for Hindi
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      // Optional: Auto-send after voice? 
      // handleSend(); 
    };

    recognition.start();
  };

  // --- ENTER KEY SUPPORT ---
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* --- CHAT WINDOW --- */}
      {isOpen && (
        <div className="bg-white w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl border border-gray-200 flex flex-col mb-4 overflow-hidden animate-fade-in transition-all">
          
          {/* HEADER */}
          <div className="bg-gradient-to-r from-kisan-green to-emerald-600 p-4 flex justify-between items-center text-white shadow-md">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Kisan Mitra</h3>
                <p className="text-xs text-green-100 opacity-90">AI Assistant (Gemini)</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="hover:bg-white/20 p-2 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* MESSAGES AREA */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3 px-4 rounded-2xl text-sm shadow-sm leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-kisan-green text-white rounded-br-none' 
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            
            {/* TYPING INDICATOR */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-bl-none shadow-sm flex gap-1 items-center h-10">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            
            {/* Invisible div to scroll to */}
            <div ref={messagesEndRef} />
          </div>

          {/* INPUT AREA */}
          <div className="p-3 bg-white border-t border-gray-100 flex gap-2 items-center">
            <button 
              onClick={startListening}
              className={`p-3 rounded-full transition-all duration-200 shadow-sm ${
                isListening 
                  ? 'bg-red-50 text-red-500 animate-pulse border border-red-200' 
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
              title="Speak"
            >
              <Mic size={20} />
            </button>
            
            <input 
              type="text" 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 text-sm outline-none bg-gray-50 p-3 rounded-xl border border-gray-200 focus:border-kisan-green focus:bg-white transition-all"
              placeholder="Ask about crops, rain, soil..."
            />
            
            <button 
              onClick={handleSend} 
              disabled={!input.trim() || isTyping}
              className="text-white bg-kisan-green p-3 rounded-xl shadow-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all transform active:scale-95"
            >
              {isTyping ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
        </div>
      )}

      {/* --- FLOATING ACTION BUTTON (FAB) --- */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-kisan-green text-white p-4 rounded-full shadow-xl hover:bg-green-700 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center ring-4 ring-green-100"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

    </div>
  );
};

export default ChatBot;