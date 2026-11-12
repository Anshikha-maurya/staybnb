import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";
import Api from "../api/ConnectApi.jsx";
function Signup() {
  // const [user, setUser] = useState([]);
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const createUser = async (e) => {
    e.preventDefault();

    try {
      setError("");
      const res = await Api.post(`/createUser`, {
        username,
        email,
        password,
      });
      console.log("Signup response:", res.data);

      alert("Signup successfully!");
      // console.log(res.data);
      setUserName("");
      setEmail("");
      setPassword("");
      navigate("/Login");
    } catch (error) {
      console.log("Signup error:", error);

      setError(error.response?.data?.message || error.message || "Signup failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome to Airbnb</h2>
          <p>Create an account to start your journey.</p>
        </div>

        <form className="auth-form"  onSubmit={createUser}>
          <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              required
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="auth-submit"
            // onClick={() => {
            //   createUser();
            // }}
           
          >
            Sign up
          </button>

          <p className="auth-terms">By signing up, you agree to our Terms of Service and Privacy Policy.</p>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
