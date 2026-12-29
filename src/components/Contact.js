// src/components/Contact.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Send, Briefcase, DollarSign, User } from 'lucide-react';
import { LinkedinIcon, GithubIcon, BehanceIcon } from './BrandIcons';
import '../styles/Contact.css';

const WHATSAPP_NUMBER = '923213762964'; // 923213762964 without + or spaces

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'awaistahir01234@gmail.com',
    href: 'mailto:awaistahir01234@gmail.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+92 321 3762964',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'awais-tahir',
    href: 'https://linkedin.com/in/awais-tahir-037245253/',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'awais37402',
    href: 'https://github.com/awais37402',
  },
  {
    icon: BehanceIcon,
    label: 'Behance',
    value: 'awaistahir3808',
    href: 'https://behance.net/awaistahir3808',
  },
];

const WORK_TYPES = [
  'Website / Web App (React / Next.js)',
  'Full-Stack Development (Node.js / MongoDB)',
  'AutoCAD Drawing (Tower / Structural / Site)',
  'Graphic Design (Logo / Poster / Social Media)',
  'UI / UX & Portfolio Design',
  'Other / Custom Project',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    workType: '',
    budget: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = [
      `*New Project Inquiry*`,
      ``,
      `*Name:* ${form.name}`,
      `*Work Type:* ${form.workType}`,
      `*Budget:* ${form.budget}`,
      ``,
      `*Details:*`,
      form.message,
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="contact-screen">
      <header className="section-head">
        <h1>
          Start a <span className="accent">Project</span>
        </h1>
        <p>Fill out the quick order form and send it straight to my WhatsApp.</p>
      </header>

      <div className="contact-grid">
        <div className="contact-links">
          {contactLinks.map(({ icon: Icon, label, value, href }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <div className="contact-icon">
                <Icon size={18} />
              </div>
              <div>
                <strong>{label}</strong>
                <span>{value}</span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="form-field">
            <label htmlFor="name">
              <User size={14} /> Your Name
            </label>
            <input
              id="name"
              name="name"
              placeholder="e.g. Ahmed Khan"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="workType">
              <Briefcase size={14} /> Work Type
            </label>
            <select
              id="workType"
              name="workType"
              value={form.workType}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Select a service...
              </option>
              {WORK_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="budget">
              <DollarSign size={14} /> Budget (PKR / USD)
            </label>
            <input
              id="budget"
              name="budget"
              placeholder="e.g. 25,000 PKR or $150"
              value={form.budget}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="message">
              <MessageCircle size={14} /> Project Details
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Describe your project requirements..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn primary">
            <Send size={16} /> {sent ? 'Opening WhatsApp...' : 'Send on WhatsApp'}
          </button>
        </motion.form>
      </div>
    </div>
  );
}