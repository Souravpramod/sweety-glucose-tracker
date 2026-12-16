import { Link } from "react-router-dom";
import "../styles/Auth.css"

function Login() {
  return (
    <main className="auth-page">
      <section className="auth-card">

        <div className="auth-card__header">
          <h1>Welcome back</h1>
          <p>Log in to access your personal glucose tracker.</p>
        </div>

        <form className="auth-form">

          <div className="auth-form__group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
            />
          </div>

          <div className="auth-form__group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>

        <Link to="/dashboard">
          <button type="button" className="auth-button">
            Login
          </button>
        </Link>
        </form>

        <div className="auth-card__footer">
          <p>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>

      </section>
    </main>
  );
}

export default Login;