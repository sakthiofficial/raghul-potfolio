"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { portfolio } from "@/data/portfolio";
import Magnetic from "@/components/Magnetic";

const SHOWREEL_URL = "https://www.youtube.com/embed/VisLLeIjA7M?autoplay=1&rel=0";

export default function Hero() {
  const { name, title, specialization, heroHeadline, heroDescription } = portfolio;
  const { scrollYProgress } = useScroll();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const [isShowreelOpen, setIsShowreelOpen] = useState(false);

  useEffect(() => {
    if (!isShowreelOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsShowreelOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isShowreelOpen]);

  const smoothPointerX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.65 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.65 });

  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const reelY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const polyOneX = useTransform(smoothPointerX, [-1, 1], [-16, 16]);
  const polyOneY = useTransform(smoothPointerY, [-1, 1], [-12, 12]);
  const polyTwoX = useTransform(smoothPointerX, [-1, 1], [14, -14]);
  const polyTwoY = useTransform(smoothPointerY, [-1, 1], [10, -10]);

  const fullNameChars = Array.from(name);
  const highlightedWord = "Ruban";
  const firstSpaceIndex = name.indexOf(" ");
  const headlineLines = heroHeadline.includes(" That ")
    ? heroHeadline.split(" That ").map((line, i) => (i === 1 ? `That ${line}` : line))
    : heroHeadline.split(",");

  const baseEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const { innerWidth, innerHeight } = window;
    pointerX.set((event.clientX / innerWidth) * 2 - 1);
    pointerY.set((event.clientY / innerHeight) * 2 - 1);
  };

  return (
    <section
      id="hero"
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
    >
      {/* Ambient background orbs */}
      <motion.div className="hero-orb hero-orb-1" style={{ y: orbOneY }} />
      <motion.div className="hero-orb hero-orb-2" style={{ y: orbTwoY }} />
      <motion.div
        className="hero-polygon hero-polygon-1"
        style={{ x: polyOneX, y: polyOneY }}
        animate={{ rotate: 360, opacity: [0.16, 0.26, 0.16] }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="hero-polygon hero-polygon-2"
        style={{ x: polyTwoX, y: polyTwoY }}
        animate={{ rotate: -360, opacity: [0.09, 0.2, 0.09] }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      />

      <div className="hero-grid">
        {/* Left: Text Content */}
        <div className="hero-content">
          {/* Specialization row */}
          <motion.div
            className="hero-spec"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: baseEase, delay: 0.08 }}
          >
            {specialization.map((spec, i) => (
              <span key={spec} style={{ display: "contents" }}>
                {i > 0 && <span className="hero-spec-sep" />}
                {spec}
              </span>
            ))}
          </motion.div>

          {/* Name */}
          <h1 className="hero-name">
            <span className="hero-name-chars" aria-label={name}>
              {fullNameChars.map((char, i) => {
                const isSpace = char === " ";
                const indexInWord = name.indexOf(highlightedWord);
                const isHighlighted =
                  indexInWord !== -1 &&
                  i >= indexInWord &&
                  i < indexInWord + highlightedWord.length;

                if (i === firstSpaceIndex) {
                  return <br key={`break-${i}`} />;
                }

                return (
                  <motion.span
                    key={`${char}-${i}`}
                    className={`hero-char${isSpace ? " space" : ""}`}
                    initial={{ opacity: 0, y: 24, rotateX: -55 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.16 + i * 0.025,
                      ease: baseEase,
                    }}
                  >
                    {isSpace ? "\u00A0" : isHighlighted ? <em>{char}</em> : char}
                  </motion.span>
                );
              })}
            </span>
          </h1>

          {/* Professional title */}
          <motion.p
            className="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: baseEase, delay: 0.42 }}
          >
            {title}
          </motion.p>

          {/* Headline */}
          <div className="hero-headline" aria-label={heroHeadline}>
            {headlineLines.map((line, lineIndex) => (
              <motion.span
                key={line}
                className="hero-headline-line"
                initial={{ opacity: 0, y: 34, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                transition={{
                  duration: 0.95,
                  delay: 0.52 + lineIndex * 0.13,
                  ease: baseEase,
                }}
              >
                {line}
              </motion.span>
            ))}
          </div>

          {/* Description */}
          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: baseEase, delay: 0.72 }}
          >
            {heroDescription}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: baseEase, delay: 0.84 }}
          >
            <Magnetic strength={14}>
              <motion.a
                href="#work"
                className="btn-primary"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
              >
                View Work
              </motion.a>
            </Magnetic>
            <Magnetic strength={12}>
              <motion.a
                href="/Raahul Resume - 2026.pdf"
                className="btn-secondary"
                download
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
              >
                Download Resume
              </motion.a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right: Showreel Card */}
        <motion.div
          className="hero-reel-wrap"
          style={{ y: reelY }}
          initial={{ opacity: 0, y: 42, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: baseEase, delay: 0.34 }}
        >
          <div
            className="hero-reel-card"
            role="button"
            tabIndex={0}
            aria-label="Play showreel"
            onClick={() => setIsShowreelOpen(true)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setIsShowreelOpen(true);
              }
            }}
          >
            {/* Card background */}
            <div className="hero-reel-bg" />
            <div className="hero-reel-scanlines" />
            <div className="hero-reel-orb hero-reel-orb-1" />
            <div className="hero-reel-orb hero-reel-orb-2" />

            {/* Main content */}
            <div className="hero-reel-content">
              <p className="hero-reel-label">INTRODUCTION FILM </p>
              <div className="hero-reel-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              {/* <p className="hero-reel-year">2 0 2 5</p> */}
            </div>

            {/* Progress bar footer */}
            <div className="hero-reel-footer">
              <div className="hero-reel-dot" />
              <div className="hero-reel-progress">
                <div className="hero-reel-progress-fill" />
              </div>
              <span className="hero-reel-duration">00:25</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint" aria-hidden="true">
        <div className="hero-scroll-line" />
        <span className="hero-scroll-text">Scroll</span>
      </div>

      {isShowreelOpen && createPortal(
        <div
          className="video-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsShowreelOpen(false);
          }}
        >
          <div className="video-modal" role="dialog" aria-modal="true" aria-labelledby="showreel-modal-title">
            <div className="video-modal-header">
              <div>
                <p className="video-modal-eyebrow">INTRODUCTION FILM </p>
                <h3 id="showreel-modal-title">Showreel</h3>
              </div>
              <button
                className="video-modal-close"
                type="button"
                onClick={() => setIsShowreelOpen(false)}
                aria-label="Close showreel"
                autoFocus
              >
                ×
              </button>
            </div>
            <div className="video-modal-player">
              <iframe
                src={SHOWREEL_URL}
                title="2025 showreel video"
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
