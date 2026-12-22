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
