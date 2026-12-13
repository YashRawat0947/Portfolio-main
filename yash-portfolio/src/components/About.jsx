import { useRef, useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import useReveal from '../hooks/useReveal';
import { PROFILE } from '../data/portfolioData';

const CODE_LINES = [
  { ln: '1', parts: [{ cls: 'code-kw', text: 'const ' }, { cls: 'code-var', text: 'engineer' }, { cls: 'code-op', text: ' = {' }] },
  { ln: '2', parts: [{ cls: '', text: '  ' }, { cls: 'code-var', text: 'name' }, { cls: 'code-op', text: ': ' }, { cls: 'code-str', text: '"Yash Rawat"' }, { cls: 'code-op', text: ',' }] },
  { ln: '3', parts: [{ cls: '', text: '  ' }, { cls: 'code-var', text: 'availability' }, { cls: 'code-op', text: ': ' }, { cls: 'code-str', text: '"Immediate Joiner"' }, { cls: 'code-op', text: ',' }] },
  { ln: '4', parts: [{ cls: '', text: '  ' }, { cls: 'code-var', text: 'education' }, { cls: 'code-op', text: ': ' }, { cls: 'code-str', text: '"B.Tech CSE (AI/ML) · 7.4 CGPA"' }, { cls: 'code-op', text: ',' }] },
  { ln: '5', parts: [{ cls: '', text: '  ' }, { cls: 'code-var', text: 'primaryLang' }, { cls: 'code-op', text: ': ' }, { cls: 'code-str', text: '"C++ / Python / JS / Go"' }, { cls: 'code-op', text: ',' }] },
  { ln: '6', parts: [{ cls: '', text: '  ' }, { cls: 'code-var', text: 'coreStack' }, { cls: 'code-op', text: ': [' }] },
  { ln: '7', parts: [{ cls: '', text: '    ' }, { cls: 'code-str', text: '"FastAPI & Node.js"' }, { cls: 'code-op', text: ', ' }, { cls: 'code-str', text: '"MongoDB & Redis"' }, { cls: 'code-op', text: ',' }] },
  { ln: '8', parts: [{ cls: '', text: '    ' }, { cls: 'code-str', text: '"PyTorch & YOLOv8"' }, { cls: 'code-op', text: ', ' }, { cls: 'code-str', text: '"Qwen2.5-VL & Gemini"' }] },
  { ln: '9', parts: [{ cls: '', text: '  ' }, { cls: 'code-op', text: '],' }] },
  { ln: '10', parts: [{ cls: '', text: '  ' }, { cls: 'code-var', text: 'internships' }, { cls: 'code-op', text: ': [' }, { cls: 'code-str', text: '"OICL (AI)"' }, { cls: 'code-op', text: ', ' }, { cls: 'code-str', text: '"3W (Backend)"' }, { cls: 'code-op', text: '],' }] },
  { ln: '11', parts: [{ cls: '', text: '  ' }, { cls: 'code-var', text: 'milestone' }, { cls: 'code-op', text: ': ' }, { cls: 'code-str', text: '"SIH 2024 Finalist @ IIT-Gn"' }] },
  { ln: '12', parts: [{ cls: 'code-op', text: '};' }] },
];

const CORE_PILLS = [
  'PyTorch',
  'FastAPI',
  'Node.js',
  'MongoDB',
  'Redis',
  'PostgreSQL',
  'YOLOv8',
  'MediaPipe',
  'React.js',
  'Docker',
  'Gemini / Qwen2.5-VL',
  'C++ (DSA)',
];

const About = () => {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  useReveal(sectionRef);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">01 / About</div>
          <h2 className="section-title">Who Am I?</h2>
          <div className="section-line" />
        </div>

        <div className="about-grid">
          <div className="about-code-block reveal" style={{ transitionDelay: '0.08s' }}>
            <div className="about-code-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="code-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="code-filename">engineer.profile.ts</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: copied ? 'var(--green)' : 'var(--cyan)',
                  background: 'rgba(0, 245, 255, 0.06)',
                  border: '1px solid rgba(0, 245, 255, 0.2)',
                  borderRadius: '6px',
                  padding: '0.25rem 0.6rem',
                }}
                data-hover
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>

            <div>
              {CODE_LINES.map((line) => (
                <div key={line.ln} className="code-line">
                  <span className="code-ln">{line.ln}</span>
                  <span>
                    {line.parts.map((part, i) => (
                      <span key={i} className={part.cls}>
                        {part.text}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-content reveal" style={{ transitionDelay: '0.16s' }}>
            <h3>Low-Latency Backends &amp; Applied Vision Systems</h3>
            <p>
              I&apos;m a Computer Science (AI/ML) undergraduate at{' '}
              <span style={{ color: 'var(--cyan)' }}>Galgotias University</span> and an{' '}
              <span style={{ color: 'var(--green)' }}>immediate joiner</span> focused on building
              production-grade systems where <strong style={{ color: 'var(--text-primary)' }}>low-latency backends</strong> meet{' '}
              <strong style={{ color: 'var(--text-primary)' }}>real-time computer vision and structured LLMs</strong>.
            </p>
            <p>
              As an <span style={{ color: 'var(--amber)' }}>AI Engineer Intern</span> at{' '}
              <strong style={{ color: 'var(--text-primary)' }}>The Oriental Insurance Company Ltd.</strong> (Jul–Sep 2026),
              I designed and delivered a two-stage <strong style={{ color: 'var(--text-primary)' }}>YOLOv8 + ResNet-50</strong>{' '}
              vehicle damage assessment and repair-cost estimation pipeline for Motor Claims.
            </p>
            <p>
              Previously, as a <span style={{ color: 'var(--purple-bright)' }}>Backend Developer Intern</span> at{' '}
              <strong style={{ color: 'var(--text-primary)' }}>3W Business Pvt. Limited</strong> (Nov 2024–Feb 2025),
              I engineered a Socket.IO real-time messaging and live notification module, and I represented our team as a{' '}
              <span style={{ color: 'var(--orange)' }}>Smart India Hackathon 2024 Finalist</span> (PSID: 1727) at IIT Gandhinagar.
            </p>

            <div className="about-highlights">
              {CORE_PILLS.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', marginTop: '1.85rem', flexWrap: 'wrap' }}>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                data-hover
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.78rem' }}
              >
                <FileText size={15} />
                View Resume
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                data-hover
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.78rem' }}
              >
                <LinkedinIcon size={15} />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                data-hover
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.78rem' }}
              >
                <GithubIcon size={15} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
