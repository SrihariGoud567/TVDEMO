import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    username: "",
    password: ""
  });

  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  /* ✅ redirect if already logged in */
  useEffect(() => {
    if (localStorage.getItem("access_token")) {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/api/token/", data);

      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("refresh_token", res.data.refresh);
      localStorage.setItem("username", data.username);

      navigate("/");

    } catch (err) {
      setError("Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Sign in to Talentvivid</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Username *</label>
            <input
              name="username"
              value={data.username}
              placeholder="Enter your username"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group password-field">
            <label>Password *</label>
            <input
              type={showPass ? "text" : "password"}
              name="password"
              value={data.password}
              placeholder="Enter your password"
              onChange={handleChange}
              required
            />
            <span className="eye" onClick={() => setShowPass(!showPass)}>
              {showPass ? "🙈" : "👁"}
            </span>
          </div>

          <div className="forgot">
            <a href="#">Forgot Password?</a>
          </div>

          {error && (
            <p style={{ color: "red", textAlign: "center" }}>
              {error}
            </p>
          )}

          <button className="login-btn" type="submit">
            Submit
          </button>

        </form>

        <div className="bottom-text">
          Don't have an account? <Link to="/register">Register</Link>
        </div>

      </div>
    </div>
  );
}

export default Login;