import { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';
import AuthContext from '../context/createContext';

export default function StudentVerify() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const enrollmentNo = location.state?.enrollmentNo;
  const email = location.state?.email;

  /* =========================
     GUARD: DIRECT ACCESS
     ========================= */
  useEffect(() => {
    if (!enrollmentNo || !email) {
      navigate('/student-login');
    }
  }, [enrollmentNo, email, navigate]);

  /* =========================
     SUBMIT
     ========================= */
  const submit = async (e) => {
    e.preventDefault();

    if (!password) {
      setError('Password is required');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const res = await api.post('/auth/student/verify', {
        enrollmentNo,
        email,
        password
      });

      login(res.data.token);
      navigate('/feed', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit}>
      {error && <p>{error}</p>}

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
