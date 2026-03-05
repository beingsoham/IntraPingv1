import { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import api from '../api/axios';
import AuthContext from '../context/createContext';
import '../styles/login.css';

const CODE_CHARS = [
  '{}', '()', '=>', '[]', '//', '&&', '||', '!=', '==', '++',
  'fn', 'if', '{', '}', ';', '0x', '01', '10',
  'POST', 'GET', 'JWT', 'API', 'null', 'ping', '404', '200',
];

function useCodeCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, particles, animId;

    function resize() {
      width  = canvas.width  = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    function makeParticle() {
      return {
        x:      Math.random() * width,
        y:      Math.random() * height,
        text:   CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)],
        size:   Math.random() * 5 + 8,
        alpha:  Math.random() * 0.06 + 0.02,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: Math.random() * 0.3 + 0.06,
        drift:  (Math.random() - 0.5) * 0.005,
      };
    }

    function init() {
      resize();
      const count = Math.floor((width * height) / 10000);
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

export default function TeacherLogin() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const { login }               = useContext(AuthContext);
  const navigate                = useNavigate();
  const canvasRef               = useRef(null);

  useCodeCanvas(canvasRef);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/teacher/login', { email, password });
      login(res.data.token);
      navigate('/feed');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <canvas ref={canvasRef} className="auth-canvas" />

      {/* ── TOPBAR ── */}
      <div className="auth-topbar">
        <span className="auth-logo" onClick={() => navigate('/')}>
          <span className="auth-logo-dot" />
          IntraPing
        </span>
        <span className="auth-topbar-link" onClick={() => navigate('/login/student')}>
          Student login →
        </span>
      </div>

      {/* ── CARD ── */}
      <div className="auth-center">
        <div className="auth-card">

          {/* header */}
          <div className="auth-card-header">
            <span className="auth-card-label">// teacher.login</span>
            <h1>Faculty access.</h1>
            <p>Sign in with your registered faculty email and password.</p>
          </div>

          {/* error */}
          {error && <div className="auth-alert auth-alert-error">{error}</div>}

          {/* form */}
          <form className="auth-fields" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label>Email</label>
              <div className="auth-input-wrap">
                <Mail size={15} strokeWidth={1.5} className="auth-input-icon" />
                <input
                  type="email"
                  placeholder="faculty@college.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label>Password</label>
              <div className="auth-input-wrap">
                <Lock size={15} strokeWidth={1.5} className="auth-input-icon" />
                <input
                  type="password"
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="auth-btn-primary" disabled={loading}>
              {loading ? 'Signing in...' : <> Sign In <ArrowRight size={15} strokeWidth={2} /></>}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}