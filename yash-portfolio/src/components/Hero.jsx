import { useEffect, useRef, useState } from 'react';
import { FileText, Zap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { HERO_TITLES, PROFILE } from '../data/portfolioData';

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const heroRef = useRef(null);

  // Typewriter effect (state transitions scheduled asynchronously inside timeouts)
  useEffect(() => {
    const current = HERO_TITLES[titleIndex];
    let timeout;

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 65);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else if (displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else {
      timeout = setTimeout(() => {
        setTitleIndex((i) => (i + 1) % HERO_TITLES.length);
        setTyping(true);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, titleIndex]);

  // Parallax fade on scroll
  useEffect(() => {
    const onScroll = () => {
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
        heroRef.current.style.opacity = `${Math.max(0.1, 1 - window.scrollY / 680)}`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="hero" className="hero">
      <div ref={heroRef} className="hero-inner">
        <div
          className="hero-status-pill"
          style={{ animation: 'fadeInUp 0.55s ease both' }}
        >
          <span className="status-pulse-dot" />
          IMMEDIATE JOINER · B.TECH CSE (AI/ML) · GALGOTIAS UNIVERSITY
        </div>

        <div className="hero-label" style={{ animation: 'fadeInUp 0.6s 0.05s ease both' }}>
          &gt;_ Hello, World! I&apos;m
        </div>

        <h1 className="hero-name" style={{ animation: 'fadeInUp 0.65s 0.1s ease both' }}>
          {PROFILE.name}
        </h1>

        <div className="hero-title" style={{ animation: 'fadeInUp 0.65s 0.18s ease both' }}>
          <span style={{ color: 'var(--cyan-dim)' }}>{'// '}</span>
          {displayed}
          <span className="typed-cursor">|</span>
        </div>

        <p className="hero-desc" style={{ animation: 'fadeInUp 0.65s 0.25s ease both' }}>
          B.Tech Computer Science (<span style={{ color: 'var(--cyan)' }}>AI/ML</span>) undergraduate and{' '}
          <span style={{ color: 'var(--green)' }}>immediate joiner</span> with hands-on{' '}
          <span style={{ color: 'var(--purple-bright)' }}>backend</span>, real-time{' '}
          <span style={{ color: 'var(--cyan)' }}>computer vision</span>, and full-stack experience — building
          low-latency systems on Node.js, FastAPI, MongoDB, Redis, and PyTorch.
        </p>

        <div className="hero-actions" style={{ animation: 'fadeInUp 0.65s 0.32s ease both' }}>
          <a href="#projects" className="btn-primary" data-hover>
            <Zap size={16} />
            View Projects
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            data-hover
          >
            <FileText size={16} />
            Resume (PDF)
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            data-hover
          >
            <GithubIcon size={16} />
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            data-hover
          >
            <LinkedinIcon size={16} />
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-line" />
        SCROLL
      </div>
    </section>
  );
};

export default Hero;
