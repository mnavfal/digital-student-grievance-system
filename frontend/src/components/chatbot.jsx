import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';

const initialMessages = [
  {
    id: 1,
    sender: 'bot',
    text: 'Hello! I am your Student Grievance Assistant. How can I help you today?',
  },
];

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingDots, setTypingDots] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (!isTyping) {
      setTypingDots('');
      return;
    }

    let dotCount = 0;
    const interval = window.setInterval(() => {
      dotCount = (dotCount + 1) % 4;
      setTypingDots('.'.repeat(dotCount));
    }, 400);

    return () => window.clearInterval(interval);
  }, [isTyping]);

  const addMessage = (sender, text) => {
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        sender,
        text,
      },
    ]);
  };

  const handleSend = async () => {
    const value = inputValue.trim();
    if (!value || isTyping) return;

    addMessage('student', value);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/chatbot`,
        { message: value }
      );

      const reply = response.data?.reply || 'Sorry, I could not process your request.';
      addMessage('bot', reply);
    } catch (error) {
      console.error('Chatbot error:', error);
      const errorMsg =
        error.response?.data?.message ||
        'Sorry, I encountered an error. Please try again.';
      addMessage('bot', errorMsg);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <button
        type="button"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 shadow-2xl shadow-slate-900/30 text-white transition duration-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
      >
        <span className="sr-only">Chat with support</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
          {isOpen ? (
            <path
              fillRule="evenodd"
              d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 11-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
              clipRule="evenodd"
            />
          ) : (
            <path d="M12 3a9 9 0 100 18 9 9 0 000-18zm1.5 11.25a.75.75 0 01-1.5 0V12H10.5a.75.75 0 010-1.5h1.5V9a.75.75 0 011.5 0v1.5H15a.75.75 0 010 1.5h-1.5v1.25z" />
          )}
        </svg>
      </button>

      {isOpen && (
        <div className="mt-4 w-[min(100vw-2rem,420px)] rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-950/15 ring-1 ring-slate-200">
          <div className="flex items-center justify-between rounded-t-3xl bg-slate-950 px-5 py-4 text-white">
            <div>
              <p className="text-base font-semibold">Student Grievance Assistant</p>
              <p className="text-xs text-slate-300">Secure, responsive support for your campus concerns.</p>
            </div>
            <button
              type="button"
              className="rounded-full bg-slate-800 p-2 text-slate-200 transition hover:bg-slate-700"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat window"
            >
              ✕
            </button>
          </div>

          <div className="flex h-[420px] flex-col overflow-hidden rounded-b-3xl bg-slate-50">
            <div className="flex-1 overflow-y-auto px-4 py-4 text-sm text-slate-800">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-3xl px-4 py-3 shadow-sm ${
                        message.sender === 'student'
                          ? 'bg-slate-950 text-white rounded-br-[4px]'
                          : 'bg-white text-slate-900 rounded-bl-[4px] border border-slate-200'
                      }`}
                    >
                      <p className="whitespace-pre-wrap break-words text-sm leading-6">{message.text}</p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="max-w-[70%] rounded-3xl bg-slate-100 px-4 py-3 text-slate-700 shadow-sm">
                      <div className="flex items-center gap-2 text-sm leading-6">
                        <span>Typing{typingDots}</span>
                        <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-slate-400" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <div className="border-t border-slate-200 bg-white px-4 py-4">
              <label htmlFor="chat-input" className="sr-only">
                Type your message
              </label>
              <div className="flex gap-3">
                <textarea
                  id="chat-input"
                  rows={1}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your grievance or question..."
                  className="min-h-[48px] flex-1 resize-none rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-200"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  className="inline-flex h-12 items-center justify-center rounded-3xl bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                  disabled={!inputValue.trim() || isTyping}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatBot;
