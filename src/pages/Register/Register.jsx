import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
    return (
    <div className="register-page">
        <div className="register-container">
        <h1>Create Account</h1>

        <p>
            Join Novel Nexus and discover your next
            favorite book.
        </p>

        <form className="register-form">
            <input
            type="text"
            placeholder="Full Name"
            required
            />

            <input
            type="email"
            placeholder="Email Address"
            required
            />

            <input
            type="password"
            placeholder="Password"
            required
            />

            <input
            type="password"
            placeholder="Confirm Password"
            required
            />

          <button type="submit">
            Register
          </button>
        </form>

        <p className="login-link">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;