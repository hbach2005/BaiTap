import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";

export default function Login() {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email";

    if (!password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(`Logged in as ${email}`);
      // navigate("/dashboard"); // nếu muốn chuyển trang sau khi login
    }
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setErrors({});
    navigate(newMode === "signin" ? "/" : "/register");
  };

  return (
    <AuthLayout
      title="Welcome Back Creative!"
      subtitle="We Are Happy To See You Again"
    >
      {/* Toggle */}
      <div className="toggle">
        <button
          className={`t-btn ${mode === "signin" ? "active" : ""}`}
          onClick={() => handleModeChange("signin")}
        >
          Sign In
        </button>
        <button
          className={`t-btn ${mode === "signup" ? "active" : ""}`}
          onClick={() => handleModeChange("signup")}
        >
          Sign Up
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <input
            type="text"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <small className="error">{errors.email}</small>}
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <small className="error">{errors.password}</small>}
        </div>

        <div className="options">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#">Forgot Password?</a>
        </div>

        <button type="submit" className="btn-primary">
          Login
        </button>

        <p className="switch">
          Don’t have an account? <Link to="/register">Sign Up</Link>
        </p>
      </form>

      {/* Social login */}
      <button className="social-btn apple">
        <img src="../../Images/IP.png" alt="Apple" />
        Log in with Apple
      </button>
      <button className="social-btn">
        <img src="../../Images/AND.png" alt="Google" />
        Log in with Google
      </button>
    </AuthLayout>
  );
}
