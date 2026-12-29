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

// Inline Behance icon
const BehanceIcon = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M7.443 5.35c.639 0 1.23.055 1.767.166.537.11.998.29 1.383.538.385.249.686.578.902.988.216.41.324.915.324 1.514 0 .649-.148 1.19-.443 1.623-.295.433-.729.787-1.302 1.062.784.226 1.368.62 1.753 1.182.385.562.577 1.24.577 2.034 0 .64-.124 1.195-.372 1.665a3.42 3.42 0 0 1-1.006 1.182 4.42 4.42 0 0 1-1.46.696 6.11 6.11 0 0 1-1.698.236H1V5.35h6.443zm-.372 5.18c.524 0 .954-.124 1.29-.372.336-.248.504-.65.504-1.207 0-.309-.056-.562-.167-.76a1.12 1.12 0 0 0-.45-.467 1.86 1.86 0 0 0-.648-.233 4.23 4.23 0 0 0-.768-.067H4.13v3.106h2.94zm.178 5.425c.591 0 1.084-.14 1.48-.42.395-.28.593-.74.593-1.382 0-.68-.198-1.166-.594-1.458-.396-.292-.89-.438-1.48-.438H4.13v3.698h3.119zM17.99 15.935c.432.414 1.054.62 1.865.62.582 0 1.082-.143 1.5-.43.418-.287.675-.589.77-.906h2.325c-.371 1.153-.94 1.978-1.706 2.475-.766.497-1.694.745-2.784.745-.756 0-1.438-.122-2.047-.365a4.33 4.33 0 0 1-1.544-1.034 4.6 4.6 0 0 1-.972-1.604 5.72 5.72 0 0 1-.342-2.03c0-.723.116-1.393.348-2.01a4.75 4.75 0 0 1 1-1.618 4.61 4.61 0 0 1 1.56-1.078 4.91 4.91 0 0 1 2.0-.397c.808 0 1.51.156 2.106.47.596.313 1.083.734 1.46 1.262.377.528.648 1.128.813 1.8.165.672.226 1.366.183 2.08h-6.75c0 .673.183 1.18.616 1.594zM20.3 9.83c-.35-.372-.93-.578-1.644-.578-.477 0-.873.08-1.187.24a2.27 2.27 0 0 0-.76.6 2.34 2.34 0 0 0-.42.84 2.77 2.77 0 0 0-.142.727h4.81c-.09-.763-.257-1.35-.607-1.722l-.05-.107zM16.28 6.416h4.855v1.182H16.28V6.416z" />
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

                      {p.behance && (
                        <a
                          className="project-github-btn"
                          href={p.behance}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <BehanceIcon size={14} />
                          View on Behance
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