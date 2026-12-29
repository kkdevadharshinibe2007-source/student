
import { useState } from "react";

function Login({
  email,
  setEmail,
  password,
  setPassword,
  handleLogin,
  error,
  loading,
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-screen">
      <div className="login-decoration">
        <div className="login-brand">
          <div className="brand-symbol">S</div>

          <span>
            STUDENT<span className="brand-light">HUB</span>
          </span>
        </div>

        <div className="login-intro">
          <span className="eyebrow">
            ENTERPRISE MANAGEMENT PORTAL
          </span>

          <h1>
            Manage students.
            <br />
            Build brighter futures.
          </h1>

          <p>
            A smarter way to manage student records, courses and
            academic information in one place.
          </p>
        </div>

        <div className="login-footer">
          STUDENT MANAGEMENT SYSTEM · 2026
        </div>
      </div>

      <div className="login-panel">
        <form className="login-card" onSubmit={handleLogin}>
          <div className="mobile-brand">
            STUDENT<span>HUB</span>
          </div>

          <span className="eyebrow">WELCOME BACK</span>

          <h2>Sign in to your account</h2>

          <p className="muted-text">
            Enter your credentials to access the dashboard.
          </p>

          <label>Email address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="primary-button login-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>

          <p className="login-note">
            Secure access powered by JWT authentication.
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
