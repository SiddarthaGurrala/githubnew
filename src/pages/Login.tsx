import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Link2, Eye, EyeOff } from "lucide-react";
import "../styles/Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Demo navigation until backend authentication is connected.
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <main className="login-card">
        <section className="form-panel">

          <div className="brand-header stagger-1">
            <div className="brand-icon">
              <Link2 size={20} />
            </div>
            <span className="brand-name">ShortLink</span>
          </div>

          <div className="stagger-1">
            <h1 className="form-title">Welcome back</h1>
            <p className="form-subtitle">
              Sign in to manage and track your short URLs
            </p>
          </div>

          <form
            className="login-form"
            onSubmit={handleLogin}
            noValidate
          >
            {error && (
              <div className="status-message error" role="alert">
                {error}
              </div>
            )}

            <div className="input-group stagger-2">
              <label htmlFor="emailInput">Email</label>

              <div className="input-wrapper">
                <input
                  id="emailInput"
                  className="input-field"
                  type="email"
                  placeholder="name@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="input-group stagger-3">
              <label htmlFor="passwordInput">Password</label>

              <div className="input-wrapper">
                <input
                  id="passwordInput"
                  className="input-field"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="toggle-password"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="button-container stagger-4">
              <button type="submit" className="btn-login">
                Login
              </button>
            </div>
          </form>

          <p className="login-register-text">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>

        </section>

        <aside className="visual-panel" aria-hidden="true">
          <div className="visual-inner">

            <div className="crosshatch-overlay"></div>

            <div className="visual-content">

              <div className="link-preview-box">
                <span className="link-preview-label">
                  Original URL
                </span>
                <p className="link-preview-url">
                  https://enterprise.example.com/q4/campaign-analytics
                </p>
              </div>

              <div className="connector-line">
                <span className="connector-dot"></span>
              </div>

              <div className="link-preview-box">
                <span className="link-preview-label">
                  Shortened Link
                </span>

                <div className="link-preview-short">
                  <span>short.link/q4-report</span>
                  <span className="badge-active">Active</span>
                </div>
              </div>

            </div>

            <div className="visual-caption">
              <h2>Shorten. Share. Analyze.</h2>
              <p>
                Fast, reliable link management built for modern teams.
              </p>
            </div>

          </div>
        </aside>

      </main>
    </div>
  );
}