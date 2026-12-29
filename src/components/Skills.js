import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/skills';
import '../styles/Skills.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05 } }),
};

export default function Skills() {
  return (
    <div className="skills-screen">
      <header className="section-head">
        <h1>My <span className="accent">Skills</span></h1>
        <p>The technologies and tools I work with daily.</p>
      </header>

      <div className="skills-categories">
        {skillsData.map((cat, ci) => (
          <div key={cat.category} className="skill-category">
            <h3 className="category-title">{cat.category}</h3>
            <div className="skill-grid">
              {cat.skills.map((skill, si) => (
                <motion.div
                  key={skill.name}
                  className="skill-card"
                  custom={ci * 3 + si}
                  initial="hidden"
                  animate="show"
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                >
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-name">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}