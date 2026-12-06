import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Palette, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
// Import your image here (adjust the path if necessary)
import profilePic from '../assets/profile_pic.jpg'; 
import '../styles/Home.css';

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
          Full-Stack Developer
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
          <button className="btn ghost" onClick={() => setActiveSection('contact')}>
            <Mail size={16} /> Contact Me
          </button>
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
          {/* Animated Glowing Rings behind the image */}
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
          
          {/* Profile Image Container */}
          <motion.div
            className="profile-image-wrapper"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <img src={profilePic} alt="Awais Tahir" className="profile-image" />
          </motion.div>
          
          {/* Floating Tech Chips */}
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