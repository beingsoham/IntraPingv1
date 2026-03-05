import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { EyeOff, Lock, Megaphone, MessageSquare, ShieldCheck, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/landing.css';

const CODE_CHARS = [
  '{}', '()', '=>', '[]', '//', '&&', '||', '!=', '==', '++',
  'fn', 'if', '{', '}', ';', '</>', '/>',
  '0x', '01', '10', '11', '/**', '*/', '...',
  'POST', 'GET', 'JWT', 'API', 'null', 'true', 'ping',
  '404', '200', '<=', '>=', '?:', '#', '@',
];

function useCodeCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, particles, animId;

    function resize() {
      width  = canvas.width  = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function makeParticle() {
      return {
        x:      Math.random() * width,
        y:      Math.random() * height,
        text:   CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)],
        size:   Math.random() * 6 + 9,
        alpha:  Math.random() * 0.07 + 0.02,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: Math.random() * 0.35 + 0.08,
        drift:  (Math.random() - 0.5) * 0.006,
      };
    }

    function init() {
      resize();
      const count = Math.floor((width * height) / 13000);
      particles = Array.from({ length: count }, makeParticle);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        ctx.font = `400 ${p.size}px 'JetBrains Mono', monospace`;
        ctx.fillStyle = `rgba(0,0,0,${p.alpha})`;
        ctx.fillText(p.text, p.x, p.y);
        p.x += p.speedX;
        p.y += p.speedY;
        p.speedX += p.drift;
        if (p.y > height + 20) { p.y = -20; p.x = Math.random() * width; }
        if (p.x > width + 40)  p.x = -40;
        if (p.x < -40)         p.x = width + 40;
      });
      animId = requestAnimationFrame(draw);
    }

    init();
    draw();
    window.addEventListener('resize', init);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', init);
    };
  }, [canvasRef]);
}

export default function Login() {
  const navigate  = useNavigate();
  const canvasRef = useRef(null);
  useCodeCanvas(canvasRef);

  const features = [
    { Icon: EyeOff,       name: 'True Anonymity',     desc: 'Your identity is hidden. No names, no traces — just your thoughts.' },
    { Icon: Lock,         name: 'Campus-Only Access', desc: 'Enrollment-verified login. Only real students and faculty get in.' },
    { Icon: Megaphone,    name: 'Open Feed',          desc: 'Posts, announcements, discussions — one living breathing space.' },
    { Icon: MessageSquare,name: 'Comments & Replies', desc: 'Engage directly. Teachers respond, students discuss.' },
    { Icon: ShieldCheck,  name: 'Pre-Moderation',     desc: 'Auto-filtering keeps conversations respectful before going live.' },
    { Icon: Zap,          name: 'Real-Time Feel',     desc: 'Instant post creation and updates, distraction-free.' },
  ];

  const stats = [
    { n: '100%', l: 'Anonymous by default'  },
    { n: '0',    l: 'Data sold or shared'   },
    { n: '∞',   l: 'Conversations possible' },
  ];

  return (
    <div className="landing-page">
      <canvas ref={canvasRef} className="landing-canvas" />
      <Navbar />

      {/* ── HERO ── */}
      <main className="landing">
        <div className="landing-badge">
          <span className="landing-badge-dot" />
          Campus-only · Fully anonymous
        </div>

        <h1>
          <span className="headline-line1">Communicate</span>
          <span className="headline-line2">without</span>
          <span className="headline-line3">// barriers.</span>
        </h1>

        <p className="landing-text">
          A private campus space where students and teachers speak openly —
          anonymity that protects, visibility that connects.
        </p>

        <div className="role-buttons">
          <button className="primary-btn" onClick={() => navigate('/login/student')}>
            I'm a Student
          </button>
          <button className="secondary-btn" onClick={() => navigate('/login/teacher')}>
            I'm a Teacher
          </button>
        </div>

        <div className="landing-scroll-hint">
          <div className="landing-scroll-line" />
          <span>scroll</span>
        </div>
      </main>

      {/* ── TICKER ── */}
      <div className="landing-ticker">
        <div className="landing-ticker-track">
          {['Anonymous', 'Secure', 'Campus-Only', 'Pre-Moderated', 'Real-Time', 'Open Dialogue', 'Verified Access', 'Student-First',
            'Anonymous', 'Secure', 'Campus-Only', 'Pre-Moderated', 'Real-Time', 'Open Dialogue', 'Verified Access', 'Student-First'
          ].map((t, i) => (
            <span key={i} className="landing-ticker-item">
              {t} <span className="ticker-dot">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="landing-features">
        <span className="landing-section-label">// what we offer</span>
        <h2 className="landing-section-title">Built for real campus conversations.</h2>
        <div className="feature-grid">
          {features.map(({ Icon, name, desc }) => (
            <div className="feature-card" key={name}>
              <Icon className="feature-icon" size={22} strokeWidth={1.5} />
              <div className="feature-name">{name}</div>
              <div className="feature-desc">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="landing-stats">
        {stats.map(s => (
          <div className="stat-item" key={s.l}>
            <div className="stat-number">{s.n}</div>
            <div className="stat-label">{s.l}</div>
          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <section className="landing-cta">
        <div className="landing-cta-box">
          <h2 className="landing-cta-title">Ready to speak freely?</h2>
          <p className="landing-cta-sub">
            Join your campus on IntraPing.<br />No judgment, just connection.
          </p>
          <div className="landing-cta-buttons">
            <button className="primary-btn" onClick={() => navigate('/login/student')}>
              Get Started — Student
            </button>
            <button className="secondary-btn" onClick={() => navigate('/login/teacher')}>
              Teacher Access
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}