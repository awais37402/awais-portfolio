// src/components/Projects.js
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, ArrowLeft, Play, FolderOpen, X, ZoomIn } from 'lucide-react';
import {
  projectsData,
  autocadProjects,
  graphicDesignProjects,
  projectCategories,
} from '../data/projects';
import '../styles/Projects.css';

// Inline GitHub icon (avoids lucide-react export issues)
const GithubIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

export default function Projects() {
  const [openCategory, setOpenCategory] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const playingVideoRef = useRef(null);

  const pauseCurrentVideo = () => {
    if (playingVideoRef.current) {
      playingVideoRef.current.pause();
      playingVideoRef.current = null;
    }
  };

  const handleVideoPlay = (e) => {
    const currentVideo = e.currentTarget;
    if (playingVideoRef.current && playingVideoRef.current !== currentVideo) {
      playingVideoRef.current.pause();
    }
    playingVideoRef.current = currentVideo;
  };

  const handleOpenFolder = (cat) => {
    pauseCurrentVideo();
    setOpenCategory(cat);
  };

  const handleBackToFolders = () => {
    pauseCurrentVideo();
    setOpenCategory(null);
  };

  const allProjects = [
    ...projectsData,
    ...autocadProjects,
    ...graphicDesignProjects,
  ];

  const grouped = projectCategories.reduce((acc, cat) => {
    acc[cat] = allProjects.filter((p) => p.category === cat);
    return acc;
  }, {});

  return (
    <div className="projects-screen">
      <header className="section-head">
        <h1>
          {openCategory ? (
            openCategory
          ) : (
            <>
              Featured <span className="accent">Projects</span>
            </>
          )}
        </h1>
        <p>
          {openCategory
            ? grouped[openCategory].length > 0
              ? `${grouped[openCategory].length} project${
                  grouped[openCategory].length > 1 ? 's' : ''
                } in this folder.`
              : 'Projects coming soon in this category.'
            : 'Browse by category.'}
        </p>
      </header>

      <AnimatePresence mode="wait">
        {!openCategory ? (
          /* ---------------- FOLDER VIEW ---------------- */
          <motion.div
            key="folders"
            className="folders-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {projectCategories.map((cat, i) => {
              const items = grouped[cat] || [];
              const isEmpty = items.length === 0;

              return (
                <motion.button
                  key={cat}
                  type="button"
                  className={`folder-card ${isEmpty ? 'folder-empty' : ''}`}
                  onClick={() => handleOpenFolder(cat)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {!isEmpty ? (
                    <div className="folder-preview">
                      {items.slice(0, 4).map((p) => (
                        <div key={p.id} className="folder-preview-tile">
                          {p.isImage ? (
                            <img
                              src={p.video}
                              alt={p.title}
                              className="folder-preview-video"
                            />
                          ) : (
                            <video
                              src={p.video}
                              muted
                              playsInline
                              preload="metadata"
                              className="folder-preview-video"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="folder-preview folder-preview-empty">
                      <FolderOpen size={28} className="folder-empty-icon" />
                      <span>Coming Soon</span>
                    </div>
                  )}

                  <div className="folder-meta">
                    <div className="folder-title-row">
                      <Folder size={16} className="folder-icon" />
                      <h3>{cat}</h3>
                    </div>
                    <span className="folder-count">
                      {isEmpty
                        ? '0 projects'
                        : `${items.length} project${items.length > 1 ? 's' : ''}`}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        ) : (
          /* ---------------- PROJECT VIEW ---------------- */
          <motion.div
            key={openCategory}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              className="back-btn"
              onClick={handleBackToFolders}
            >
              <ArrowLeft size={15} /> Back to folders
            </button>

            {grouped[openCategory].length > 0 ? (
              <div
                className={
                  openCategory === 'Web Development'
                    ? 'projects-grid'
                    : 'projects-grid autocad-grid'
                }
              >
                {grouped[openCategory].map((p, i) => (
                  <motion.article
                    key={p.id}
                    className="project-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -6 }}
                  >
                    <div className="project-video-wrapper">
                      {p.isImage ? (
                        <div
                          className="project-image-container"
                          onClick={() => setLightboxImage(p)}
                        >
                          <img
                            src={p.video}
                            alt={p.title}
                            className="project-video project-image"
                          />
                          <div className="project-zoom-badge">
                            <ZoomIn size={14} />
                          </div>
                        </div>
                      ) : (
                        <>
                          <video
                            src={p.video}
                            loop
                            muted
                            playsInline
                            controls
                            preload="metadata"
                            className="project-video"
                            onPlay={handleVideoPlay}
                          />
                          <div className="project-play-badge">
                            <Play size={14} fill="currentColor" />
                          </div>
                        </>
                      )}
                    </div>

                    <div className="project-body">
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      <div className="project-tags">
                        {p.tech.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>

                      {p.github && (
                        <a
                          className="project-github-btn"
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GithubIcon size={14} />
                          View on GitHub
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <motion.div
                className="empty-folder-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <FolderOpen size={56} className="empty-state-icon" />
                <h3>No projects yet</h3>
                <p>Projects for {openCategory} will be added soon.</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- IMAGE LIGHTBOX ---------------- */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxImage(null)}
              >
                <X size={20} />
              </button>
              <img
                src={lightboxImage.video}
                alt={lightboxImage.title}
                className="lightbox-image"
              />
              <div className="lightbox-caption">
                <h3>{lightboxImage.title}</h3>
                <p>{lightboxImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
