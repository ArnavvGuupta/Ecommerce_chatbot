import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase-config";
import "./Auth.css";

function friendlyFirebaseError(error) {
  switch (error.code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect email or password.";
    case "auth/invalid-email":
      return "That email address doesn't look right.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error — check your connection and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}

// onLoggedIn is called with the Firebase user after a successful login,
// onSwitchToRegister lets the user jump to the registration screen instead
export default function Login({ onLoggedIn, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "" });

  function validate() {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) newErrors.email = "Enter a valid email address";
    if (!password) newErrors.password = "Enter your password";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setStatus({ message: "", type: "" });

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
      setStatus({ message: "Signed in! Redirecting…", type: "success" });

      setTimeout(() => {
        if (onLoggedIn) onLoggedIn(userCredential.user);
      }, 600);

    } catch (error) {
      console.error("Login error:", error);
      setStatus({ message: friendlyFirebaseError(error), type: "error" });
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <aside className="auth-brand-panel">
        <div className="auth-brand-mark">
          <span className="auth-brand-dot"></span>
          <span className="auth-brand-name">Shop Assistant</span>
        </div>

        <div className="auth-brand-copy">
          <h1>Welcome back.<br />Pick up right where you left off.</h1>
          <p>Sign in to see your saved chats, past orders, and personalized picks.</p>
        </div>

        <div className="auth-chat-preview" aria-hidden="true">
          <div className="auth-bubble auth-bubble--bot">Welcome back! Want to see what's new since your last visit?</div>
          <div className="auth-bubble auth-bubble--user">Yes please</div>
        </div>
      </aside>

      <main className="auth-form-panel">
        <div className="auth-form-card">
          <h2>Sign in</h2>
          <p className="auth-subtext">
            New here?{" "}
            <button type="button" className="link-btn" onClick={onSwitchToRegister}>Create an account</button>
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="loginEmail">Email address</label>
              <input
                type="email"
                id="loginEmail"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={errors.email ? "invalid" : ""}
              />
              <span className="auth-error">{errors.email}</span>
            </div>

            <div className="auth-field">
              <label htmlFor="loginPassword">Password</label>
              <div className="auth-password-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  id="loginPassword"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={errors.password ? "invalid" : ""}
                />
                <button
                  type="button"
                  className="auth-toggle-visibility"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <span className="auth-error">{errors.password}</span>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
            </button>

            {status.message && (
              <div className={`auth-form-status ${status.type}`} role="status" aria-live="polite">
                {status.message}
              </div>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}
