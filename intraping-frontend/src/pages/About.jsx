import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { EyeOff, Lock, ShieldCheck, Users, LayoutDashboard, Filter } from 'lucide-react';
import '../styles/about.css';

const features = [
  { Icon: EyeOff,        num: '01', title: 'Anonymous Posting',       desc: 'Share your thoughts without revealing your identity. Your name stays hidden, your voice stays loud.' },
  { Icon: Lock,          num: '02', title: 'Secure Communication',    desc: 'End-to-end encryption ensures your messages stay private between you and the platform.' },
  { Icon: ShieldCheck,   num: '03', title: 'Verified Access',         desc: 'Only verified students and teachers can join. Enrollment-based login keeps the network trusted.' },
  { Icon: Users,         num: '04', title: 'Community Driven',        desc: 'Built for the campus community to foster open dialogue between students and faculty.' },
  { Icon: LayoutDashboard, num: '05', title: 'User-Friendly Interface', desc: 'Easy to navigate and use for all tech skill levels — no learning curve, just communication.' },
  { Icon: Filter,        num: '06', title: 'Pre-Moderation',          desc: 'All posts are reviewed before going live to maintain a respectful and safe environment.' },
];

export default function About() {
  return (
    <>
      <Navbar />

      <div className="about-container">

        {/* ── HERO ── */}
        <div className="about-hero">
          <span className="about-hero-label">// about.intraping</span>
          <h1>
            Built for campus.
            <em>// by students, for students</em>
          </h1>
          <p>
            IntraPing is a private campus communication platform designed to
            bridge the gap between students and faculty — openly, securely,
            and without fear of judgment.
          </p>
        </div>

        <div className="about-content">

          {/* ── INFO SECTIONS ── */}
          <div className="info-section">
            <span className="info-section-tag">// mission</span>
            <div>
              <h2>About IntraPing</h2>
              <p>
                We believe in the power of open, honest, and secure dialogue.
                By providing a safe space for anonymous interaction, we empower
                every voice on campus to be heard without fear of judgment or
                repercussion.
              </p>
            </div>
          </div>

          <div className="info-section">
            <span className="info-section-tag">// team</span>
            <div>
              <h2>Meet the Developers</h2>
              <p>
                We are a team of passionate students dedicated to improving
                campus life through technology. Our backgrounds in software
                engineering, design, and cybersecurity came together to build
                IntraPing — a platform that truly serves the university community.
              </p>
            </div>
          </div>

          {/* ── FEATURE CARDS ── */}
          <div className="features-section">
            <div className="features-section-header">
              <span>// key features</span>
              <h2>Everything you need to connect.</h2>
            </div>

            <div className="feature-cards">
              {features.map(({ Icon, num, title, desc }) => (
                <div className="feature-card" key={num}>
                  <div className="feature-card-top">
                    <span className="feature-card-num">{num}</span>
                    <Icon className="feature-card-icon" size={22} strokeWidth={1.5} />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <span className="feature-card-arrow">→</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}