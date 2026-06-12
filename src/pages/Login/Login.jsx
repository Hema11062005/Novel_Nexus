import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
    return (
    <div className="login-page">
        <div className="login-container">
        <h1>Welcome Back</h1>

        <p>
            Login to continue shopping at
            <strong> Novel Nexus</strong>
        </p>

        <form className="login-form">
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

            <button type="submit">
            Login
            </button>
        </form>

        <p className="register-link">
            Don't have an account?{" "}
            <Link to="/register">
            Sign Up
            </Link>
        </p>
        </div>
    </div>
    );
}

export default Login;