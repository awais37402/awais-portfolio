import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react'; // Removed Settings import
import '../styles/TitleBar.css';

export default function TitleBar() {
  const [time, setTime] = useState(new Date());
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const toggleTheme = () => {
    setDark(!dark);
    document.body.classList.toggle('light-theme');
  };

  return (
    <div className="title-bar">
      <div className="window-controls">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
      </div>
      <div className="title-center">AWAIS PORTFOLIO — v1.0</div>
      <div className="title-right">
        <span className="clock">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
        <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        {/* The Settings button has been removed from here */}
      </div>
    </div>
  );
}