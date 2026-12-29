import React from 'react';
import {
  Home as HomeIcon, User, Code2, FolderKanban,
  Briefcase, Mail, Palette
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { motion } from 'framer-motion';
import profilePic from '../assets/profile_pic.jpg';
import '../styles/Sidebar.css';

const navItems = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Sidebar({ activeSection, setActiveSection }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">
          <img src={profilePic} alt="Awais" />
        </div>
        <div className="brand-text">
          <strong>Awais</strong>
          <span>Developer</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${activeSection === id ? 'active' : ''}`}
            onClick={() => setActiveSection(id)}
          >
            {activeSection === id && (
              <motion.div layoutId="activePill" className="active-pill" />
            )}
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="socials">
          <a href="https://github.com/awais37402" target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon size={16} />
          </a>
          <a href="https://linkedin.com/in/awais-tahir-037245253/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon size={16} />
          </a>
          <a href="https://behance.net/awaistahir3808" target="_blank" rel="noreferrer" aria-label="Behance">
            <Palette size={16} />
          </a>
        </div>
        <div className="profile-chip">
          <div className="avatar">
            <img src={profilePic} alt="Awais Tahir" />
          </div>
          <div>
            <strong>Awais Tahir</strong>
            <span>Rawalpindi, PK</span>
          </div>
        </div>
      </div>
    </aside>
  );
}