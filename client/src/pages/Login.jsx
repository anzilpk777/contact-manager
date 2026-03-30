import { useState } from "react";
import API from "../service/api";
import { useNavigate, Link } from "react-router-dom";
import "../style/contact.css";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/login", data);
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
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

        <h2>Welcome back</h2>
        <p className="auth-sub">Sign in to access your contacts</p>

        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <div className="field-wrap">
              <input
                type="email"
                placeholder="Email address"
                autoComplete="email"
                onChange={(e) => setData({ ...data, email: e.target.value })}
              />
              <span className="field-icon">✉️</span>
            </div>

            <div className="field-wrap">
              <input
                type="password"
                placeholder="Password"
                autoComplete="current-password"
                onChange={(e) => setData({ ...data, password: e.target.value })}
              />
              <span className="field-icon">🔒</span>
            </div>
          </div>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign In →"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
}
