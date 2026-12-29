import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar } from 'lucide-react';
import '../styles/Experience.css';

const experience = [
  {
    role: 'AutoCAD Designer',
    company: 'Huawei Company',
    duration: '2 Years',
    bullets: [
      'Created detailed telecom tower drawings.',
      'Designed top views and elevations.',
      'Produced technical layouts and equipment placement plans.',
      'Performed tower load checking and design documentation.',
    ],
  },
  {
    role: 'Graphic Designer',
    company: 'Barak Company',
    duration: '3 Months',
    bullets: [
      'Designed social media creatives.',
      'Produced marketing banners and brand visuals.',
      'Worked with Photoshop, Illustrator, Figma, and Canva.',
    ],
  },
];

export default function Experience() {
  return (
    <div className="experience-screen">
      <header className="section-head">
        <h1>Professional <span className="accent">Experience</span></h1>
        <p>Where I've worked and what I've learned.</p>
      </header>

      <div className="timeline">
        {experience.map((exp, i) => (
          <motion.div
            key={exp.company}
            className="timeline-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
          >
            <div className="timeline-dot" />
            <div className="exp-card">
              <div className="exp-header">
                <div>
                  <h3>{exp.role}</h3>
                  <p className="company">
                    <Building2 size={14} /> {exp.company}
                  </p>
                </div>
                <span className="duration">
                  <Calendar size={14} /> {exp.duration}
                </span>
              </div>
              <ul className="exp-bullets">
                {exp.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}