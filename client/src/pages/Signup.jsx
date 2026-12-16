import { Link } from "react-router-dom"
import "../styles/Auth.css"


function Signup() {
  return (
    <main className="auth-page">
      <section className="auth-card">

        <div className="auth-card__header">
          <h1>Create your account</h1>
          <p>Start keeping track of your glucose readings.</p>
        </div>

        <form className="auth-form">

          <div className="auth-form__group">
            <label htmlFor="name">Full name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              autoComplete="name"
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
            />
          </div>

          <div className="auth-form__group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
            />
          </div>

          <div className="auth-form__group">
            <label htmlFor="confirm-password">Re-Enter Password</label>
            <input
              type="password"
              id="confirm-password"
              name="confirm-password"
              placeholder="Confirm the password"
              autoComplete="password-confirmed"
            />
          </div>


            <Link to="/dashboard">
          <button type="button" className="auth-button">
            Create account
          </button>
            </Link>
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