import React, { useState, useEffect } from 'react';
import { Sun, Moon, Share2, X, Copy, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import '../styles/TitleBar.css';

const SHARE_URL = 'https://awais-portfolio-yrpd.vercel.app/';

export default function TitleBar() {
  const [time, setTime] = useState(new Date());
  const [dark, setDark] = useState(true);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const toggleTheme = () => {
    setDark(!dark);
    document.body.classList.toggle('light-theme');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Awais Tahir — Portfolio',
          text: 'Check out Awais Tahir’s portfolio — Full-Stack Developer, AutoCAD Designer & Graphic Designer.',
          url: SHARE_URL,
        });
        return;
      } catch {
        // cancelled or failed → open modal
      }
    }
    setShareOpen(true);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const input = document.getElementById('share-url-input');
      if (input) {
        input.select();
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    }
  };

  return (
    <>
      <div className="title-bar">
        <div className="window-controls">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>

        <div className="title-center">AWAIS PORTFOLIO</div>

        <div className="title-right">
          <span className="clock">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>

          <button
            className="icon-btn"
            onClick={handleShare}
            title="Share Portfolio"
            aria-label="Share Portfolio"
          >
            <Share2 size={16} />
          </button>

          <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {shareOpen && (
          <motion.div
            className="share-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShareOpen(false)}
          >
            <motion.div
              className="share-modal"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="share-head">
                <span>Share Portfolio</span>
                <button
                  className="icon-btn"
                  onClick={() => setShareOpen(false)}
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="share-body">
                <p>Copy the link below to share this portfolio:</p>
                <div className="share-row">
                  <input
                    id="share-url-input"
                    type="text"
                    readOnly
                    value={SHARE_URL}
                    onFocus={(e) => e.target.select()}
                  />
                  <button
                    className={`share-copy-btn ${copied ? 'copied' : ''}`}
                    onClick={copyLink}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}