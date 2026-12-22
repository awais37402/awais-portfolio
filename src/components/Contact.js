import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { LinkedinIcon, GithubIcon, BehanceIcon } from './BrandIcons';
import '../styles/Contact.css';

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
    value: 'Chat on WhatsApp',
    href: 'https://wa.me/923213762964',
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

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Portfolio Contact');
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:awaistahir01234@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="contact-screen">
      <header className="section-head">
        <h1>
          Get in <span className="accent">Touch</span>
        </h1>
        <p>Have a project in mind? Let's build something great.</p>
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
          <div className="form-row">
            <input
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <input
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn primary">
            <Send size={16} /> {sent ? 'Opening Email...' : 'Send Message'}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
