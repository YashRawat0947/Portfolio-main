import { useRef, useState } from 'react';
import { Check, Copy, FileText, Globe, Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import useReveal from '../hooks/useReveal';
import { PROFILE } from '../data/portfolioData';

const Contact = () => {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  useReveal(sectionRef);

  const handleCopy = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">07 / Contact</div>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <div className="section-line" />
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Immediate Joiner · Open to Engineering Roles</h3>
            <p>
              I&apos;m immediately available for full-time roles and engineering teams building
              AI/ML computer vision pipelines, low-latency backends, and full-stack products.
              Reach out directly via email, phone, or any of my profiles below.
            </p>

            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`} className="contact-link" data-hover>
                <span className="contact-link-left">
                  <Mail size={17} />
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: copied ? 'var(--green)' : 'var(--cyan)',
                    background: 'rgba(0, 245, 255, 0.08)',
                    border: '1px solid rgba(0, 245, 255, 0.25)',
                    borderRadius: '6px',
                    padding: '0.22rem 0.55rem',
                  }}
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </a>

              <a href={PROFILE.phoneHref} className="contact-link" data-hover>
                <span className="contact-link-left">
                  <Phone size={17} />
                  {PROFILE.phone}
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
                data-hover
              >
                <span className="contact-link-left">
                  <LinkedinIcon size={17} />
                  {PROFILE.linkedinLabel}
                </span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
                data-hover
              >
                <span className="contact-link-left">
                  <GithubIcon size={17} />
                  {PROFILE.githubLabel}
                </span>
              </a>

              <a
                href={PROFILE.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
                data-hover
              >
                <span className="contact-link-left">
                  <Globe size={17} />
                  portfolio-main-nine-black.vercel.app
                </span>
              </a>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: '0.12s' }}>
            <div
              style={{
                background: 'rgba(0, 0, 0, 0.62)',
                border: '1px solid var(--border)',
                borderRadius: '14px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  borderBottom: '1px solid var(--border)',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57', display: 'block' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e', display: 'block' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840', display: 'block' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
                  contact.sh
                </span>
              </div>

              <div style={{ padding: '1.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', lineHeight: 2 }}>
                <div>
                  <span style={{ color: 'var(--green)' }}>yash@portfolio</span>
                  <span style={{ color: 'var(--text-muted)' }}>:~$ </span>
                  <span style={{ color: 'var(--text-primary)' }}>whoami</span>
                </div>
                <div style={{ color: 'var(--cyan)', paddingLeft: '1rem' }}>
                  Yash Rawat — AI/ML, CV &amp; Backend Engineer
                </div>

                <div style={{ marginTop: '0.5rem' }}>
                  <span style={{ color: 'var(--green)' }}>yash@portfolio</span>
                  <span style={{ color: 'var(--text-muted)' }}>:~$ </span>
                  <span style={{ color: 'var(--text-primary)' }}>cat status.txt</span>
                </div>
                <div style={{ color: 'var(--purple-bright)', paddingLeft: '1rem' }}>
                  ✓ Immediate Joiner — Open to Full-Time &amp; AI/Backend Roles
                </div>

                <div style={{ marginTop: '0.5rem' }}>
                  <span style={{ color: 'var(--green)' }}>yash@portfolio</span>
                  <span style={{ color: 'var(--text-muted)' }}>:~$ </span>
                  <span style={{ color: 'var(--text-primary)' }}>echo $STACK</span>
                </div>
                <div style={{ color: 'var(--text-primary)', paddingLeft: '1rem' }}>
                  PyTorch · FastAPI · Node.js · MongoDB · Redis · React
                </div>

                <div style={{ marginTop: '0.5rem' }}>
                  <span style={{ color: 'var(--green)' }}>yash@portfolio</span>
                  <span style={{ color: 'var(--text-muted)' }}>:~$ </span>
                  <span style={{ color: 'var(--text-primary)' }}>ping yash --message</span>
                </div>
                <div style={{ color: 'var(--text-muted)', paddingLeft: '1rem' }}>
                  &gt; {PROFILE.email} · {PROFILE.phone}
                </div>
                <div style={{ color: 'var(--text-muted)', paddingLeft: '1rem' }}>
                  <span style={{ color: 'var(--cyan)', animation: 'blink 1s infinite' }}>█</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginTop: '1rem' }}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-primary"
                data-hover
              >
                <Mail size={16} />
                Send Email
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                data-hover
              >
                <FileText size={16} />
                Resume PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
