import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import AuthContext from '../context/createContext';
import '../styles/role.css';

export default function TeacherLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post('/auth/teacher/login', {
        email,
        password
      });

      login(res.data.token);
      navigate('/feed');
    } catch (error) {
      alert(
        error.response?.data?.message ||
        'Teacher login failed'
      );
    }
  };

  return (
    <div className="role-container">
      <div className="role-box">
        <h1>Teacher Login</h1>
        <p className="role-subtitle">
          Faculty access only
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
