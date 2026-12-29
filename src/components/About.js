// src/components/About.js
import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code2, Briefcase, Rocket, Sparkles } from 'lucide-react';
import '../styles/About.css';

const stats = [
  { icon: Briefcase, label: 'Years Experience', value: 2, suffix: '+' },
  { icon: Rocket, label: 'Projects Built', value: 15, suffix: '+' },
  { icon: Code2, label: 'Technologies', value: 20, suffix: '+' },
  { icon: Sparkles, label: 'Design Tools', value: 6, suffix: '+' },
];

function CountUp({ end, suffix = '', duration = 1400 }) {
  const [count, setCount] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    let startTime = null;

    const easeOutQuad = (t) => 1 - (1 - t) * (1 - t);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = easeOutQuad(progress);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [end, duration]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function About() {
  return (
    <div className="about-screen">
      <header className="section-head">
        <h1>About <span className="accent">Me</span></h1>
        <p>A developer with a designer's eye and an engineer's mind.</p>
      </header>

      <div className="about-grid">
        <motion.div
          className="about-card intro-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>Who I Am</h2>
          <p>
            I'm Awais Tahir — a React.js and full-stack developer based in Rawalpindi,
            Pakistan. I specialize in crafting premium, high-performance web
            applications with a strong focus on user experience and clean design.
          </p>
          <p>
            My journey began with graphic design, which gave me an eye for detail
            and composition. From there I moved into frontend engineering, and
            now I build full end-to-end applications with React, Next.js,
            Node.js, and modern databases.
          </p>
        </motion.div>

        <motion.div
          className="about-card journey-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2>My Journey</h2>
          <ul>
            <li><span>01</span> Started with AutoCAD drafting at Huawei — building precision layouts.</li>
            <li><span>02</span> Moved into graphic design — branding, visuals, and marketing creatives.</li>
            <li><span>03</span> Transitioned to frontend development with HTML, CSS, and JavaScript.</li>
            <li><span>04</span> Now building full-stack apps with React, Next.js, Node.js, and MongoDB.</li>
          </ul>
        </motion.div>
      </div>

      <div className="stats-grid">
        {stats.map(({ icon: Icon, label, value, suffix }, i) => (
          <motion.div
            key={label}
            className="stat-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.08 }}
          >
            <Icon size={22} className="stat-icon" />
            <div className="stat-value">
              <CountUp end={value} suffix={suffix} duration={1400 + i * 150} />
            </div>
            <div className="stat-label">{label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}