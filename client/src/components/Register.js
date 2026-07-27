import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase-config";
import "./Auth.css";

function friendlyFirebaseError(error) {
  switch (error.code) {
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/invalid-email":
      return "That email address doesn't look right.";
    case "auth/weak-password":
      return "Choose a stronger password (8+ characters).";
    case "auth/network-request-failed":
      return "Network error — check your connection and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}

// onRegistered is called with the Firebase user after a successful signup,
// onSwitchToLogin lets the user jump to the login screen instead
export default function Register({ onRegistered, onSwitchToLogin }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "" });

  function validate() {
    const newErrors = {};

    if (!fullName.trim()) newErrors.fullName = "Please enter your name";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) newErrors.email = "Enter a valid email address";

    if (password.length < 8) newErrors.password = "Password must be at least 8 characters";

    if (confirmPassword !== password) newErrors.confirmPassword = "Passwords do not match";

    if (!agreedToTerms) newErrors.terms = "You must accept the terms to continue";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setStatus({ message: "", type: "" });

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: fullName.trim() });

      await setDoc(doc(db, "users", user.uid), {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        createdAt: serverTimestamp()
      });

      setStatus({ message: "Account created! Redirecting…", type: "success" });

      setTimeout(() => {
        if (onRegistered) onRegistered(user);
      }, 900);

    } catch (error) {
      console.error("Registration error:", error);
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
          <h1>Your cart has questions.<br />Now it has answers.</h1>
          <p>Create an account to save your chats, track orders, and pick up recommendations right where you left off.</p>
        </div>

        <div className="auth-chat-preview" aria-hidden="true">
          <div className="auth-bubble auth-bubble--bot">Found 3 jackets under ₹2,000 — want the warmest one?</div>
          <div className="auth-bubble auth-bubble--user">Yes, add it to my cart</div>
        </div>
      </aside>

      <main className="auth-form-panel">
        <div className="auth-form-card">
          <h2>Create your account</h2>
          <p className="auth-subtext">
            Already shopping with us?{" "}
            <button type="button" className="link-btn" onClick={onSwitchToLogin}>Sign in</button>
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="fullName">Full name</label>
              <input
                type="text"
                id="fullName"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={errors.fullName ? "invalid" : ""}
              />
              <span className="auth-error">{errors.fullName}</span>
            </div>

            <div className="auth-field">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={errors.email ? "invalid" : ""}
              />
              <span className="auth-error">{errors.email}</span>
            </div>

            <div className="auth-field">
              <label htmlFor="phone">Phone number <span className="auth-optional">(optional)</span></label>
              <input
                type="tel"
                id="phone"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <div className="auth-password-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  autoComplete="new-password"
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
              <span className="auth-hint">At least 8 characters</span>
              <span className="auth-error">{errors.password}</span>
            </div>

            <div className="auth-field">
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="auth-password-wrap">
                <input
                  type={showConfirm ? "text" : "password"}
                  id="confirmPassword"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={errors.confirmPassword ? "invalid" : ""}
                />
                <button
                  type="button"
                  className="auth-toggle-visibility"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? "Hide" : "Show"}
                </button>
              </div>
              <span className="auth-error">{errors.confirmPassword}</span>
            </div>

            <label className="auth-checkbox-row">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
              />
              <span>I agree to the Terms of Service and Privacy Policy</span>
            </label>
            <span className="auth-error">{errors.terms}</span>

            <button type="submit" className="auth-submit-btn" disabled={submitting}>
              {submitting ? "Creating account…" : "Create account"}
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
