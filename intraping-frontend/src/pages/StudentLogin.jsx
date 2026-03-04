import { useState } from "react";
import api from "../api/axios";
import "../styles/login.css";

const StudentLogin = () => {
  const [step, setStep] = useState(1);

  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  /* =========================
     STEP 1: REQUEST PASSWORD
     ========================= */
  const requestPassword = async () => {
  if (!enrollmentNo || !email) {
    setError("Enrollment number and email are required");
    return;
  }

  setLoading(true);
  setError("");
  setMessage("");

  try {
    const res = await api.post("/auth/student/request-password", {
      enrollmentNo,
      email,
    });

    setMessage(res.data.message);
    setStep(2);
  } catch (err) {
    setError(err.response?.data?.message || "Failed to send password");
  } finally {
    setLoading(false); // 👈 THIS WILL NOW ALWAYS RUN
  }
};

  /* =========================
     STEP 2: VERIFY LOGIN
     ========================= */
  const verifyLogin = async () => {
    if (!password) {
      setError("Password is required");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const res = await api.post("/auth/student/verify", {
        enrollmentNo,
        password,
        email,
      });

      localStorage.setItem("token", res.data.token);
      window.location.href = "/feed"; // ✅ correct route
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Student Login</h2>

        {error && <div className="login-error">{error}</div>}
        {message && <div className="login-success">{message}</div>}

        {step === 1 && (
          <>
            <input
              type="text"
              placeholder="Enrollment Number"
              value={enrollmentNo}
              onChange={(e) => setEnrollmentNo(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={requestPassword} disabled={loading}>
              {loading ? "Sending..." : "Send Password"}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={verifyLogin} disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default StudentLogin;
