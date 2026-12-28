// src/components/Chatbot.js
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import '../styles/Chatbot.css';

const QUICK_REPLIES = [
  'What skills do you have?',
  'Show me your projects',
  'How can I contact you?',
  'Are you available for work?',
];

const getBotReply = (text) => {
  const q = text.toLowerCase();

  if (q.includes('skill') || q.includes('tech') || q.includes('stack')) {
    return 'Awais works with React, Next.js, Node.js, Express, MongoDB, Tailwind, Framer Motion, AutoCAD, and graphic design tools like Photoshop, Illustrator, and Figma.';
  }
  if (q.includes('project') || q.includes('portfolio') || q.includes('work')) {
    return 'You can browse his projects under the Projects tab — Web Development, AutoCAD, and Graphic Design folders, each with videos/previews and GitHub or Behance links.';
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach')) {
    return 'Head to the Contact tab to send a message, or connect via GitHub, LinkedIn, or Behance from the sidebar.';
  }
  if (q.includes('available') || q.includes('freelance') || q.includes('job')) {
    return 'Yes — Awais is currently available for freelance and full-time opportunities.';
  }
  if (q.includes('autocad') || q.includes('cad') || q.includes('design')) {
    return 'He has strong AutoCAD experience with telecom towers, structural details, site layouts, and 3D models — check the AutoCAD folder in Projects.';
  }
  if (q.includes('experience') || q.includes('background')) {
    return 'Check the Experience tab for his full timeline. He combines full-stack development with AutoCAD and graphic design.';
  }
  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return 'Hello! 👋 Ask me about Awais’s skills, projects, experience, or how to contact him.';
  }
  return 'I’m a simple portfolio assistant. Try asking about skills, projects, experience, AutoCAD, or contact info.';
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Hi! I’m Awais’s AI assistant. How can I help you today?',
    },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setInput('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: 'bot', text: getBotReply(trimmed) },
      ]);
    }, 350);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="chatbot-sticky-layer">
      <div className="chatbot-anchor">
        {/* Floating toggle button */}
        <button
          type="button"
          className="chatbot-fab"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close chat' : 'Open chat'}
        >
          {open ? <X size={20} /> : <MessageCircle size={20} />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              className="chatbot-panel"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <div className="chatbot-header">
                <div>
                  <strong>AI Assistant</strong>
                  <span>Ask about Awais</span>
                </div>
                <button
                  type="button"
                  className="chatbot-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="chatbot-messages" ref={listRef}>
                {messages.map((m, i) => (
                  <div key={i} className={`chatbot-msg ${m.from}`}>
                    {m.text}
                  </div>
                ))}
              </div>

              <div className="chatbot-quick">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>

              <form className="chatbot-input-row" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" aria-label="Send">
                  <Send size={16} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}