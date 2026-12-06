// src/components/Projects.js
import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import '../styles/Projects.css';

export default function Projects() {
  return (
    <div className="projects-screen">
      <header className="section-head">
        <h1>Featured <span className="accent">Projects</span></h1>
        <p>A selection of work I've built and shipped.</p>
      </header>

      <div className="projects-grid">
        {projectsData.map((p, i) => (
          <motion.article
            key={p.id}
            className="project-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6 }}
          >
            {/* Video Player */}
            <div className="project-video-wrapper">
              <video 
                src={p.video} 
                loop 
                muted 
                playsInline 
                controls /* 👈 Allows user to play/pause */
                preload="metadata" /* 👈 Loads just the first frame */
                className="project-video"
              />
            </div>

            {/* Project Details */}
            <div className="project-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="project-tags">
                {p.tech.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}