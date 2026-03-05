import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Trash2, ShieldAlert, ChevronRight } from 'lucide-react';
import api from '../../api/axios';
import AuthContext from '../../context/createContext';
import '../../styles/settings.css';

export default function Settings() {
  const { token, user, logout } = useContext(AuthContext);
  const navigate                = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await api.delete('/auth/delete-account', {
        headers: { Authorization: `Bearer ${token}` },
      });
      logout();
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete account.');
    } finally {
      setDeleting(false);
      setShowConfirm(false);
    }
  };

  return (
    <div className="settings-page">

      <div className="settings-header">
        <span className="settings-label">// preferences</span>
        <h1>Settings</h1>
      </div>

      {/* ── ACCOUNT INFO ── */}
      <div className="settings-section">
        <span className="settings-section-label">// account</span>
        <div className="settings-card">
          <div className="settings-info-row">
            <span className="settings-info-key">Name</span>
            <span className="settings-info-val">{user?.name || user?.realName || '—'}</span>
          </div>
          <div className="settings-info-row">
            <span className="settings-info-key">Email</span>
            <span className="settings-info-val">{user?.email || '—'}</span>
          </div>
          <div className="settings-info-row">
            <span className="settings-info-key">Role</span>
            <span className="settings-info-val">{user?.role || '—'}</span>
          </div>
          {user?.enrollmentNo && (
            <div className="settings-info-row">
              <span className="settings-info-key">Enrollment</span>
              <span className="settings-info-val">{user.enrollmentNo}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── ACTIONS ── */}
      <div className="settings-section">
        <span className="settings-section-label">// actions</span>
        <div className="settings-card">

          {/* Logout */}
          <button className="settings-action-row" onClick={handleLogout}>
            <div className="settings-action-left">
              <div className="settings-action-icon settings-action-icon--default">
                <LogOut size={16} strokeWidth={1.5} />
              </div>
              <div>
                <div className="settings-action-title">Log out</div>
                <div className="settings-action-desc">Sign out of your account on this device.</div>
              </div>
            </div>
            <ChevronRight size={16} strokeWidth={1.5} className="settings-action-chevron" />
          </button>

          <div className="settings-divider" />

          {/* Delete */}
          <button
            className="settings-action-row settings-action-row--danger"
            onClick={() => setShowConfirm(true)}
          >
            <div className="settings-action-left">
              <div className="settings-action-icon settings-action-icon--danger">
                <Trash2 size={16} strokeWidth={1.5} />
              </div>
              <div>
                <div className="settings-action-title">Delete account</div>
                <div className="settings-action-desc">Permanently remove your account and all posts.</div>
              </div>
            </div>
            <ChevronRight size={16} strokeWidth={1.5} className="settings-action-chevron" />
          </button>

        </div>
      </div>

      {/* ── CONFIRM DELETE MODAL ── */}
      {showConfirm && (
        <div className="settings-overlay">
          <div className="settings-modal">
            <div className="settings-modal-icon">
              <ShieldAlert size={24} strokeWidth={1.5} />
            </div>
            <h2>Delete account?</h2>
            <p>
              This will permanently delete your account and all your posts.
              This action <strong>cannot be undone</strong>.
            </p>
            <div className="settings-modal-actions">
              <button
                className="settings-modal-cancel"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="settings-modal-confirm"
                onClick={handleDeleteAccount}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Yes, delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}