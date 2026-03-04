import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/landing.css';

export default function Login() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main className="landing">
        <h1>Communicate without barriers</h1>

        <p className="landing-text">
          IntraPing is a private campus communication platform that allows
          students and teachers to connect openly, securely, and without fear.
        </p>

        <div className="role-buttons">
          <button
            className="primary-btn"
            onClick={() => navigate('/login/student')}
          >
            Student
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate('/login/teacher')}
          >
            Teacher
          </button>
        </div>
      </main>

      <Footer />
      <style>{`
        @media (max-width: 768px) {
          .landing {
            padding: 1rem;
          }
          .landing h1 {
            font-size: 2rem;
            text-align: center;
          }
          .landing-text {
            font-size: 1rem;
            text-align: center;
          }
          .role-buttons {
            flex-direction: column;
            width: 100%;
            gap: 1rem;
          }
          .primary-btn, .secondary-btn {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}
