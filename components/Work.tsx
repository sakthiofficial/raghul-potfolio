"use client";

import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Project } from "@/data/portfolio";
import { createPortal } from "react-dom";

export default function Work() {
  const { projects } = portfolio;
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [previewProjectId, setPreviewProjectId] = useState<string | null>(null);
  const [visibleProjectIds, setVisibleProjectIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  const openProject = (project: Project) => {
    if (project.videoUrl) setActiveProject(project);
  };

  const getPreviewUrl = (project: Project) => {
    if (!project.videoUrl) return "";
    const videoId = project.videoUrl.match(/embed\/([^?&]+)/)?.[1];
    const separator = project.videoUrl.includes("?") ? "&" : "?";
    return `${project.videoUrl}${separator}mute=1&controls=0&loop=1&playsinline=1${videoId ? `&playlist=${videoId}` : ""}`;
  };

  const setProjectVisibility = (projectId: string, visible: boolean) => {
    setVisibleProjectIds((current) => {
      const next = new Set(current);
      if (visible) next.add(projectId);
      else next.delete(projectId);
      return next;
    });
  };

  return (
    <section id="work" className="work-section">
      <ScrollReveal>
        <div className="work-header">
          <div>
            <p className="section-eyebrow">Selected Works</p>
            <h2 className="section-title">Featured Projects</h2>
          </div>
          <span className="work-count">{String(projects.length).padStart(2, "0")} Projects</span>
        </div>
      </ScrollReveal>

      <div className="work-grid">
        {projects.map((project, i) => (
          <ScrollReveal key={project.id} delay={i * 60}>
            <motion.article
              className={`project-card${project.wide ? " wide" : ""}${visibleProjectIds.has(project.id) ? " in-view" : ""}`}
              role={project.videoUrl ? "button" : undefined}
              tabIndex={project.videoUrl ? 0 : undefined}
              aria-label={project.videoUrl ? `Play ${project.title}` : undefined}
              onClick={() => openProject(project)}
              onMouseEnter={() => project.videoUrl && setPreviewProjectId(project.id)}
              onMouseLeave={() => setPreviewProjectId(null)}
              onFocus={() => project.videoUrl && setPreviewProjectId(project.id)}
              onBlur={() => setPreviewProjectId(null)}
              onViewportEnter={() => setProjectVisibility(project.id, true)}
              onViewportLeave={() => setProjectVisibility(project.id, false)}
              viewport={{ amount: 0.6 }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openProject(project);
                }
              }}
              whileHover={{ y: -8, rotateX: 1.4, rotateY: -1.4 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
            >
              {/* Gradient thumbnail background */}
              <div
                className="project-card-bg"
                style={{ background: project.gradient }}
                aria-hidden="true"
              />

              {project.mobileImage && (
                <div
                  className="project-card-mobile-image"
                  style={{ backgroundImage: `url("${project.mobileImage}")` }}
                  aria-hidden="true"
                />
              )}

              {/* {project.videoUrl && previewProjectId === project.id && (
                <iframe
                  className="project-card-video"
                  src={getPreviewUrl(project)}
                  title=""
                  tabIndex={-1}
                  aria-hidden="true"
                  allow="autoplay; encrypted-media"
                />
              )} */}

              {/* Gradient overlay for text legibility */}
              <div className="project-card-overlay" aria-hidden="true" />

              {/* Index number */}
              <span className="project-card-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>

              

              {/* Text content */}
              <div className="project-card-content">
                <p className="project-card-category">{project.category}</p>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-year">{project.year}</p>
              </div>
            </motion.article>
          </ScrollReveal>
        ))}
      </div>

      {activeProject?.videoUrl && createPortal(
        <div
          className="video-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
        >
          <div className="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title">
            <div className="video-modal-header">
              <div>
                <p className="video-modal-eyebrow">{activeProject.category}</p>
                <h3 id="video-modal-title">{activeProject.title}</h3>
              </div>
              <button
                className="video-modal-close"
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close video"
                autoFocus
              >
                ×
              </button>
            </div>
            <div className="video-modal-player">
              <iframe
                src={activeProject.videoUrl}
                title={`${activeProject.title} video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
