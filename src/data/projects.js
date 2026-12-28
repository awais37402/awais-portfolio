// src/data/projects.js

// ---------------- WEB DEV VIDEOS ----------------
import carVideo from '../assets/video/car-website.mp4';
import portfolioVideo from '../assets/video/portfolio-website.mp4';
import teethVideo from '../assets/video/teeth-website.mp4';
import watchVideo from '../assets/video/watch-gallery.mp4';
import productVideo from '../assets/video/add-product.mp4';
import ordersVideo from '../assets/video/orders-management.mp4';
import resumeVideo from '../assets/video/ai-resume-builder.mp4';

// ---------------- AUTOCAD DESIGNS (.png) ----------------
import cad1 from '../assets/autocad/1.png';
import cad2 from '../assets/autocad/2.png';
import cad3 from '../assets/autocad/3.png';
import cad4 from '../assets/autocad/4.png';
import cad5 from '../assets/autocad/5.png';
import cad6 from '../assets/autocad/6.png';
import cad7 from '../assets/autocad/7.png';
import cad8 from '../assets/autocad/8.png';
import cad9 from '../assets/autocad/9.png';

// ---------------- GRAPHIC DESIGN (mixed .png & .jpg) ----------------
import gd1 from '../assets/graphic-design/1.png';
import gd2 from '../assets/graphic-design/2.jpg';
import gd3 from '../assets/graphic-design/3.jpg';
import gd4 from '../assets/graphic-design/4.jpg';
import gd5 from '../assets/graphic-design/5.png';
import gd6 from '../assets/graphic-design/6.jpg';
import gd7 from '../assets/graphic-design/7.png';
import gd8 from '../assets/graphic-design/8.jpg';
import gd9 from '../assets/graphic-design/9.png';

const BEHANCE_URL = 'https://behance.net/awaistahir3808';

// ---------------- WEB DEVELOPMENT PROJECTS ----------------
export const projectsData = [
  {
    id: 1,
    title: 'Car Website',
    category: 'Web Development',
    description:
      'A modern, responsive website built for a car dealership featuring vehicle listings and dynamic UI.',
    tech: ['React', 'CSS', 'JavaScript'],
    video: carVideo,
    isImage: false,
    github: 'https://github.com/awais37402/cars',
  },
  {
    id: 2,
    title: 'Portfolio Website',
    category: 'Web Development',
    description:
      'A premium desktop-style portfolio built with React and Framer Motion.',
    tech: ['React', 'Framer Motion', 'CSS'],
    video: portfolioVideo,
    isImage: false,
    github: 'https://github.com/awais37402/awais-portfolio',
  },
  {
    id: 3,
    title: 'Teeth Website',
    category: 'Web Development',
    description:
      'A clean, professional dental clinic website with appointment booking and service details.',
    tech: ['Next.js', 'Tailwind', 'Node.js'],
    video: teethVideo,
    isImage: false,
    github: 'https://github.com/awais37402/doctor',
  },
  {
    id: 4,
    title: 'Watch Gallery',
    category: 'Web Development',
    description:
      'Timeless Elegance - An e-commerce showcase for luxury watches with smooth interactions.',
    tech: ['React', 'Context API', 'CSS'],
    video: watchVideo,
    isImage: false,
    github: 'https://github.com/awais37402/watch',
  },
  {
    id: 5,
    title: 'Add Product (Backend)',
    category: 'Web Development',
    description:
      'Admin interface to add and manage products, connected to a live backend database.',
    tech: ['MongoDB', 'Express', 'React'],
    video: productVideo,
    isImage: false,
    github: 'https://github.com/awais37402/watch',
  },
  {
    id: 6,
    title: 'Orders Management',
    category: 'Web Development',
    description:
      'A comprehensive admin dashboard for tracking and managing customer orders.',
    tech: ['React', 'Redux', 'Node.js'],
    video: ordersVideo,
    isImage: false,
    github: 'https://github.com/awais37402/watch',
  },
  {
    id: 7,
    title: 'AI Resume Builder',
    category: 'Web Development',
    description:
      'An intelligent web app that generates tailored resumes using AI prompts.',
    tech: ['Next.js', 'OpenAI API', 'Tailwind'],
    video: resumeVideo,
    isImage: false,
    github: 'https://github.com/awais37402/resume',
  },
];

// ---------------- AUTOCAD PROJECTS (9 Items) ----------------
export const autocadProjects = [
  {
    id: 101,
    title: 'Tower Structural Drawing',
    category: 'AutoCAD',
    description:
      'Complete telecom tower structural and foundation drawing with elevation and details.',
    tech: ['AutoCAD', '2D Drafting', 'Structural'],
    video: cad1,
    isImage: true,
  },
  {
    id: 102,
    title: 'Steel Connection Details',
    category: 'AutoCAD',
    description:
      'Steel structure connection details and fabrication layout with sections.',
    tech: ['AutoCAD', 'Steel Structure', 'Details'],
    video: cad2,
    isImage: true,
  },
  {
    id: 103,
    title: 'Column & Beam Sections',
    category: 'AutoCAD',
    description:
      'Structural column and beam reinforcement sections with dimensioning.',
    tech: ['AutoCAD', 'Sections', 'Drafting'],
    video: cad3,
    isImage: true,
  },
  {
    id: 104,
    title: 'Boundary Wall 3D Model',
    category: 'AutoCAD',
    description:
      '3D boundary wall and fencing model with base foundation.',
    tech: ['AutoCAD', '3D Modeling', 'Rendering'],
    video: cad4,
    isImage: true,
  },
  {
    id: 105,
    title: 'Equipment Room Layout',
    category: 'AutoCAD',
    description:
      'Detailed structural layout plan with equipment placement and dimensions.',
    tech: ['AutoCAD', 'Layout Plan', 'Dimensioning'],
    video: cad5,
    isImage: true,
  },
  {
    id: 106,
    title: 'Site Access & Placement',
    category: 'AutoCAD',
    description:
      'Site access, entry gate, and equipment placement layout plan.',
    tech: ['AutoCAD', 'Site Plan', 'Layout'],
    video: cad6,
    isImage: true,
  },
  {
    id: 107,
    title: 'Triangulated Tower Elevation',
    category: 'AutoCAD',
    description:
      'Existing 30m high self-support triangulated tower elevation drawing.',
    tech: ['AutoCAD', 'Elevation', 'Telecom Tower'],
    video: cad7,
    isImage: true,
  },
  {
    id: 108,
    title: 'Site Layout Plan',
    category: 'AutoCAD',
    description:
      'Site layout plan for tower base, boundary wall, and gate.',
    tech: ['AutoCAD', 'Site Layout', '2D Drafting'],
    video: cad8,
    isImage: true,
  },
  {
    id: 109,
    title: 'Foundation Structural Details',
    category: 'AutoCAD',
    description:
      'Tower foundation, equipment room, and structural details with schedules.',
    tech: ['AutoCAD', 'Foundation', 'Details'],
    video: cad9,
    isImage: true,
  },
];

// ---------------- GRAPHIC DESIGN PROJECTS (9 Items) ----------------
export const graphicDesignProjects = [
  {
    id: 201,
    title: 'Sneaker Sale Social Post',
    category: 'Graphic Design',
    description:
      'Promotional social media banner for sneaker arrivals with bold typography and offer badge.',
    tech: ['Photoshop', 'Social Media', 'Poster'],
    video: gd1,
    isImage: true,
    behance: BEHANCE_URL,
  },
  {
    id: 202,
    title: 'Logo & Brand Showcase',
    category: 'Graphic Design',
    description:
      'Collection of modern business logos and brand marks presented on a dark showcase board.',
    tech: ['Illustrator', 'Logo Design', 'Branding'],
    video: gd2,
    isImage: true,
    behance: BEHANCE_URL,
  },
  {
    id: 203,
    title: 'YouTube Thumbnail Design',
    category: 'Graphic Design',
    description:
      'High-contrast YouTube thumbnail with creator cutout, neon lighting, and clear title text.',
    tech: ['Photoshop', 'Thumbnail', 'Compositing'],
    video: gd3,
    isImage: true,
    behance: BEHANCE_URL,
  },
  {
    id: 204,
    title: 'Mobile App UI Mockup',
    category: 'Graphic Design',
    description:
      'Travel app interface mockup displayed on multiple mobile screens with clean layout.',
    tech: ['Figma', 'UI Mockup', 'App Design'],
    video: gd4,
    isImage: true,
    behance: BEHANCE_URL,
  },
  {
    id: 205,
    title: '7UP Product Ad Design',
    category: 'Graphic Design',
    description:
      'Refreshing beverage advertisement with splash effects and vibrant green branding.',
    tech: ['Photoshop', 'Product Ad', 'Retouching'],
    video: gd5,
    isImage: true,
    behance: BEHANCE_URL,
  },
  {
    id: 206,
    title: 'Shoe Promo Banner',
    category: 'Graphic Design',
    description:
      'E-commerce sale banner for footwear featuring product highlights and discount layout.',
    tech: ['Illustrator', 'Banner', 'E-commerce'],
    video: gd6,
    isImage: true,
    behance: BEHANCE_URL,
  },
  {
    id: 207,
    title: 'Organic Honey Label',
    category: 'Graphic Design',
    description:
      'Packaging label and jar mockup design for organic honey with natural botanical accents.',
    tech: ['Illustrator', 'Packaging', 'Label Design'],
    video: gd7,
    isImage: true,
    behance: BEHANCE_URL,
  },
  {
    id: 208,
    title: 'Burger Promo Poster',
    category: 'Graphic Design',
    description:
      'Bold food advertisement poster with diagonal color blocking and appetizing burger visual.',
    tech: ['Photoshop', 'Poster', 'Food Ad'],
    video: gd8,
    isImage: true,
    behance: BEHANCE_URL,
  },
  {
    id: 209,
    title: 'Web Banner Set',
    category: 'Graphic Design',
    description:
      'Modern website banner and slider concepts with balanced typography and product layout.',
    tech: ['Photoshop', 'Web Banner', 'Layout'],
    video: gd9,
    isImage: true,
    behance: BEHANCE_URL,
  },
];

export const projectCategories = [
  'Web Development',
  'AutoCAD',
  'Graphic Design',
];
