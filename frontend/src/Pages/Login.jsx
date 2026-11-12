import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Api from "../api/ConnectApi.jsx";
import "./Auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Validation states
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return;
    }
    setEmailError("");
    setPasswordError("");
    setLoading(true);

    try {
      const res = await Api.post("/login", {
        email,
        password,
      });

      console.log("Login successful:", res.data);

      const role = res.data.Role;
      console.log("Role:", role);

      setEmail("");
      setPassword("");

      navigate("/");
    } catch (error) {
      console.log("Login error:", error);

      if (error.response?.status === 401 || error.response?.status === 404) {
        setEmailError("Invalid email or password");
        setPasswordError("Invalid email or password");
      } else {
        setEmailError("Something went wrong. Please try again.");
        setPasswordError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome back</h2>
          <p>Log in to find your perfect stay.</p>
        </div>

        <form className="auth-form" onSubmit={loginUser}>
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email address</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              value={email}
              style={{
                border: emailError ? "2px solid #dc2626" : undefined,
              }}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError("");
              }}
            />

            {emailError && (
              <span
                style={{
                  color: "#dc2626",
                  display: "block",
                  fontSize: "13px",
                  fontWeight: "500",
                  marginTop: "5px",
                }}
              >
                {emailError}
              </span>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
              value={password}
              style={{
                border: passwordError ? "2px solid #dc2626" : undefined,
              }}
              // onChange={(e) => {
              //   setPassword(e.target.value);
              //   setPasswordError("");
              // }}
              onChange={(e) => {
                const value = e.target.value;
                setPassword(value);

                if (value.length < 8) {
                  setPasswordError(value.length > 0 ? "Password must be at least 8 characters" : "");
                } else {
                  setPasswordError("");
                }
              }}
            />

            {passwordError && (
              <span
                style={{
                  color: "#dc2626",
                  display: "block",
                  fontSize: "13px",
                  fontWeight: "500",
                  marginTop: "5px",
                }}
              >
                {passwordError}
              </span>
            )}
          </div>

          <div className="forgot-password">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
