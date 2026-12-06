// src/data/projects.js

import carVideo from '../assets/video/car-website.mp4';
import portfolioVideo from '../assets/video/portfolio-website.mp4';
import teethVideo from '../assets/video/teeth-website.mp4';
import watchVideo from '../assets/video/watch-gallery.mp4';
import productVideo from '../assets/video/add-product.mp4';
import ordersVideo from '../assets/video/orders-management.mp4';
import resumeVideo from '../assets/video/ai-resume-builder.mp4';

export const projectsData = [
  {
    id: 1,
    title: 'Car Website',
    description: 'A modern, responsive website built for a car dealership featuring vehicle listings and dynamic UI.',
    tech: ['React', 'CSS', 'JavaScript'],
    video: carVideo,
  },
  {
    id: 2,
    title: 'Portfolio Website',
    description: 'A premium desktop-style portfolio built with React and Framer Motion.',
    tech: ['React', 'Framer Motion', 'CSS'],
    video: portfolioVideo,
  },
  {
    id: 3,
    title: 'Teeth Website',
    description: 'A clean, professional dental clinic website with appointment booking and service details.',
    tech: ['Next.js', 'Tailwind', 'Node.js'],
    video: teethVideo,
  },
  {
    id: 4,
    title: 'Watch Gallery',
    description: 'Timeless Elegance - An e-commerce showcase for luxury watches with smooth interactions.',
    tech: ['React', 'Context API', 'CSS'],
    video: watchVideo,
  },
  {
    id: 5,
    title: 'Add Product (Backend)',
    description: 'Admin interface to add and manage products, connected to a live backend database.',
    tech: ['MongoDB', 'Express', 'React'],
    video: productVideo,
  },
  {
    id: 6,
    title: 'Orders Management',
    description: 'A comprehensive admin dashboard for tracking and managing customer orders.',
    tech: ['React', 'Redux', 'Node.js'],
    video: ordersVideo,
  },
  {
    id: 7,
    title: 'AI Resume Builder',
    description: 'An intelligent web app that generates tailored resumes using AI prompts.',
    tech: ['Next.js', 'OpenAI API', 'Tailwind'],
    video: resumeVideo,
  },
];