import { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import LeetCode from './components/LeetCode';
import Contact from './components/Contact';
import CertificateModal from './components/CertificateModal';
import { PROFILE } from './data/portfolioData';

const PHASES = [
  'Initializing systems...',
  'Loading particle engine...',
  'Compiling portfolio...',
  'Ready!',
];

const LoadingScreen = ({ onDone }) => {
  const [progress, setProgress] = useState(0);

  const phase =
    progress < 30 ? 0 : progress < 60 ? 1 : progress < 90 ? 2 : 3;

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onDone, 180);
          return 100;
        }
        return p + 5;
      });
    }, 25);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--bg-dark)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-mono)',
      }}
    >
      <div
        style={{
          fontSize: '3rem',
          fontWeight: 900,
          background: 'linear-gradient(135deg, #00f5ff, #7c3aed)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1.75rem',
          fontFamily: 'var(--font-sans)',
          letterSpacing: '-0.03em',
        }}
      >
        {PROFILE.shortLogo}
      </div>

      <div
        style={{
          fontSize: '0.75rem',
          color: 'var(--cyan)',
          letterSpacing: '0.15em',
          marginBottom: '1.25rem',
          minHeight: '1.2em',
        }}
      >
        {PHASES[phase]}
      </div>

      <div
        style={{
          width: '200px',
          height: '2px',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '2px',
          overflow: 'hidden',
          marginBottom: '0.75rem',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--cyan), var(--purple-bright))',
            borderRadius: '2px',
            boxShadow: '0 0 10px rgba(0,245,255,0.5)',
            transition: 'width 0.04s linear',
          }}
        />
      </div>

      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
        {progress}%
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="footer-logo">&lt;YR/&gt;</div>
    <p className="footer-text">
      Designed &amp; Built with <span className="footer-heart">♥</span> by {PROFILE.name}
    </p>
    <p className="footer-text" style={{ marginTop: '0.45rem', fontSize: '0.7rem' }}>
      {PROFILE.university} · B.Tech CSE (AI/ML) · Immediate Joiner
    </p>
  </footer>
);

function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(null);

  return (
    <>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}

      <div className="app" style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.45s ease' }}>
        <ParticleBackground />
        <div className="grid-overlay" />
        <CustomCursor />

        <Navbar />

        <main>
          <Hero />

          <div className="section-divider" />
          <About />

          <div className="section-divider" />
          <Experience onSelectCertificate={setActiveCertificate} />

          <div className="section-divider" />
          <Projects />

          <div className="section-divider" />
          <Skills />

          <div className="section-divider" />
          <Achievements onSelectCertificate={setActiveCertificate} />

          <div className="section-divider" />
          <LeetCode username="yashrawat2006" />

          <div className="section-divider" />
          <Contact />
        </main>

        <Footer />

        <CertificateModal
          key={activeCertificate?.id || 'closed'}
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      </div>
    </>
  );
}

export default App;
