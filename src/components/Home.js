// src/components/Home.js
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Palette } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import profilePic from '../assets/profile_pic.jpg';
import '../styles/Home.css';

const WHATSAPP_URL = 'https://wa.me/923000000000';

const WhatsappIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.695.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

export default function Home({ setActiveSection }) {
  return (
    <div className="home-screen">
      <div className="home-left">
        <motion.div
          className="status-badge"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <span className="status-dot" />
          Available for Projects
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Hello, I'm <span className="accent">Awais.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          AutoCAD Designer <span className="accent">|</span> Full-Stack Developer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          I build modern websites and digital experiences that blend
          clean engineering with creative design.
        </motion.p>

        <motion.div
          className="home-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <button className="btn primary" onClick={() => setActiveSection('projects')}>
            Explore My Projects <ArrowRight size={16} />
          </button>

          <a
            className="btn whatsapp"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsappIcon size={16} /> WhatsApp
          </a>
        </motion.div>

        <motion.div
          className="home-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <a href="https://github.com/awais37402" target="_blank" rel="noreferrer">
            <GithubIcon size={18} /> GitHub
          </a>
          <a href="https://linkedin.com/in/awais-tahir-037245253/" target="_blank" rel="noreferrer">
            <LinkedinIcon size={18} /> LinkedIn
          </a>
          <a href="https://behance.net/awaistahir3808" target="_blank" rel="noreferrer">
            <Palette size={18} /> Behance
          </a>
        </motion.div>
      </div>

      <div className="home-right">
        <div className="orb-container">
          <motion.div
            className="orb"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="orb orb-2"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          />

          <div className="profile-image-wrapper">
            <img
              src={profilePic}
              alt="Awais Tahir"
              className="profile-image"
              loading="eager"
              decoding="async"
            />
          </div>

          <motion.div
            className="float-chip chip-1"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            React.js
          </motion.div>
          <motion.div
            className="float-chip chip-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Next.js
          </motion.div>
          <motion.div
            className="float-chip chip-3"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            Node.js
          </motion.div>
        </div>
      </div>
    </div>
  );
}