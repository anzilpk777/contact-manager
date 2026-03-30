import { useState } from "react";
import API from "../service/api";
import { useNavigate, Link } from "react-router-dom";
import "../style/contact.css";

export default function Signup() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (data.password !== data.confirmPassword) {
      return alert("Passwords do not match");
    }

    setLoading(true);
    try {
      const res = await API.post("/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">📒</div>
          <span>Contactly</span>
        </div>

        <h2>Create account</h2>
        <p className="auth-sub">Start managing your contacts for free</p>

        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <div className="field-wrap">
              <input
                placeholder="Full name"
                autoComplete="name"
                onChange={(e) =>
                  setData({ ...data, name: e.target.value })
                }
              />
              <span className="field-icon">👤</span>
            </div>

            <div className="field-wrap">
              <input
                type="email"
                placeholder="Email address"
                autoComplete="email"
                onChange={(e) =>
                  setData({ ...data, email: e.target.value })
                }
              />
              <span className="field-icon">✉️</span>
            </div>

            <div className="field-wrap">
              <input
                type="password"
                placeholder="Create a password"
                autoComplete="new-password"
                onChange={(e) =>
                  setData({ ...data, password: e.target.value })
                }
              />
              <span className="field-icon">🔒</span>
            </div>

            <div className="field-wrap">
              <input
                type="password"
                placeholder="Confirm password"
                autoComplete="new-password"
                onChange={(e) =>
                  setData({ ...data, confirmPassword: e.target.value })
                }
              />
              <span className="field-icon">🔒</span>
            </div>
          </div>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? "Creating account…" : "Get Started →"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/">Sign in</Link>
        </p>
      </div>
    </div>
  );
}