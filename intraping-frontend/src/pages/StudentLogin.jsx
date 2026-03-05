import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft, Mail, Hash } from "lucide-react";
import api from "../api/axios";
import "../styles/login.css";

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

const StudentLogin = () => {
  const [step, setStep]               = useState(1);
  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [email, setEmail]             = useState("");
  const [password, setPassword]       = useState("");
  const [loading, setLoading]         = useState(false);
  const [message, setMessage]         = useState("");
  const [error, setError]             = useState("");
  const canvasRef                     = useRef(null);
  const navigate                      = useNavigate();

  useCodeCanvas(canvasRef);

  const requestPassword = async () => {
    if (!enrollmentNo || !email) {
      setError("Enrollment number and email are required");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const res = await api.post("/auth/student/request-password", { enrollmentNo, email });
      setMessage(res.data.message);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send password");
    } finally {
      setLoading(false);
    }
  };

  const verifyLogin = async () => {
    if (!password) { setError("Password is required"); return; }
    try {
      setLoading(true);
      setError("");
      setMessage("");
      const res = await api.post("/auth/student/verify", { enrollmentNo, password, email });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/feed";
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <canvas ref={canvasRef} className="auth-canvas" />

      {/* ── NAV ── */}
      <div className="auth-topbar">
        <span className="auth-logo" onClick={() => navigate('/')}>
          <span className="auth-logo-dot" />
          IntraPing
        </span>
        <span className="auth-topbar-link" onClick={() => navigate('/login/teacher')}>
          Teacher login →
        </span>
      </div>

      {/* ── CARD ── */}
      <div className="auth-center">
        <div className="auth-card">

          {/* step indicator */}
          <div className="auth-steps">
            <div className={`auth-step ${step >= 1 ? 'active' : ''}`}>
              <span className="auth-step-num">01</span>
              <span className="auth-step-label">Identify</span>
            </div>
            <div className="auth-step-line" />
            <div className={`auth-step ${step >= 2 ? 'active' : ''}`}>
              <span className="auth-step-num">02</span>
              <span className="auth-step-label">Verify</span>
            </div>
          </div>

          {/* heading */}
          <div className="auth-card-header">
            <span className="auth-card-label">// student.login</span>
            <h1>{step === 1 ? 'Who are you?' : 'Check your email.'}</h1>
            <p>
              {step === 1
                ? 'Enter your enrollment number and college email to receive a one-time password.'
                : `We sent a password to ${email}. Enter it below to sign in.`
              }
            </p>
          </div>

          {/* alerts */}
          {error   && <div className="auth-alert auth-alert-error">{error}</div>}
          {message && <div className="auth-alert auth-alert-success">{message}</div>}

          {/* step 1 */}
          {step === 1 && (
            <div className="auth-fields">
              <div className="auth-field">
                <label>Enrollment Number</label>
                <div className="auth-input-wrap">
                  <Hash size={15} strokeWidth={1.5} className="auth-input-icon" />
                  <input
                    type="text"
                    placeholder="e.g. 23211.."
                    value={enrollmentNo}
                    onChange={(e) => setEnrollmentNo(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && requestPassword()}
                  />
                </div>
              </div>

              <div className="auth-field">
                <label>College Email</label>
                <div className="auth-input-wrap">
                  <Mail size={15} strokeWidth={1.5} className="auth-input-icon" />
                  <input
                    type="email"
                    placeholder="you@college.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && requestPassword()}
                  />
                </div>
              </div>

              <button className="auth-btn-primary" onClick={requestPassword} disabled={loading}>
                {loading ? 'Sending...' : <>Send Password <ArrowRight size={15} strokeWidth={2} /></>}
              </button>
            </div>
          )}

          {/* step 2 */}
          {step === 2 && (
            <div className="auth-fields">
              <div className="auth-field">
                <label>One-Time Password</label>
                <div className="auth-input-wrap">
                  <input
                    type="password"
                    placeholder="Enter the password from your email"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && verifyLogin()}
                    autoFocus
                  />
                </div>
              </div>

              <button className="auth-btn-primary" onClick={verifyLogin} disabled={loading}>
                {loading ? 'Signing in...' : <>Sign In <ArrowRight size={15} strokeWidth={2} /></>}
              </button>

              <button className="auth-btn-ghost" onClick={() => { setStep(1); setError(''); setMessage(''); }}>
                <ArrowLeft size={14} strokeWidth={2} /> Back
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default StudentLogin;