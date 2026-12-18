import { Link,useNavigate } from "react-router-dom"
import "../styles/Auth.css"
import { useState } from "react";
import { useAuth } from "../context/AuthContext";



function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  

async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    // 1. Check each required field separately.
    if (!name) {
        setError('Name is required.');
        return;
    }

    if (!email) {
        setError('Email address is required.');
        return;
    }

    if (!password.trim()) {
        setError('Password is required.');
        return;
    }

    if (!confirmPassword.trim()) {
        setError('Please confirm your password.');
        return;
    }

    
    if (password.length < 8 || password.length > 10) {
        setError('Password must be between 8 and 10 characters.');
        return;
    }

   
    if (!/[A-Z]/.test(password)) {
        setError('Password must contain at least one uppercase letter.');
        return;
    }

   
    if (!/[0-9]/.test(password)) {
        setError('Password must contain at least one number.');
        return;
    }

   
    if (!/@/.test(password)) {
        setError('Password must contain the @ symbol.');
        return;
    }

    
    if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
    }

   
    setLoading(true);

    try {
        await signup({
            name,
            email,
            password,
            confirmPassword,
        });

        navigate('/dashboard', { replace: true });

    } catch (error) {
        setError(error.message || 'Unable to create account.');

    } finally {
        setLoading(false);
    }
}



  return (
    <main className="auth-page">
      <section className="auth-card">

        <div className="auth-card__header">
          <h1>Create your account</h1>
          <p>Start keeping track of your glucose readings.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>

          <div className="auth-form__group">
            <p className="auth-hint">
              8–10 characters, including one uppercase letter,
              one number and the @ symbol.
          </p>
            <label htmlFor="name">Full name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-form__group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-form__group">
          <label htmlFor="password">Password</label>

          <div className="auth-password-field">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="auth-password-toggle"
              onClick={() => setShowPassword((previous) => !previous)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.1A11 11 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-4 4.9" />
                  <path d="M6.6 6.6C3.6 8.4 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.2-.9" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

          <div className="auth-form__group">
          <label htmlFor="confirm-password">Re-Enter Password</label>

          <div className="auth-password-field">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirm-password"
              name="confirmPassword"
              placeholder="Confirm the password"
              autoComplete="new-password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="auth-password-toggle"
              onClick={() => setShowConfirmPassword((previous) => !previous)}
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              aria-pressed={showConfirmPassword}
            >
              {showConfirmPassword ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.1A11 11 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-4 4.9" />
                  <path d="M6.6 6.6C3.6 8.4 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.2-.9" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}


            <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <div className="auth-card__footer">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>

      </section>
    </main>
  );
}

export default Signup;