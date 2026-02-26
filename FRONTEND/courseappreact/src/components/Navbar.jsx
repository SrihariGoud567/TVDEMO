import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const token = localStorage.getItem("access_token");
  const username = localStorage.getItem("username");

  const logout = () => {
    localStorage.clear();
    navigate("/");
    window.location.reload(); // refresh UI state
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        <img src="/logo.jpeg" alt="Talent Vivid logo" />
      </div>

      {/* CENTER LINKS */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li>Services</li>
        <li>Batches</li>
        <li>Programs</li>
        <li>Contact</li>
      </ul>

      {/* RIGHT SIDE */}
      <div className="nav-right">

        {!token ? (
          <>
            <Link to="/register" className="signup">Sign Up</Link>
            <Link to="/login" className="signin">Sign In</Link>
          </>
        ) : (
          <div className="profile-box">

            <div
              className="profile-icon"
              onClick={() => setOpen(!open)}
            >
              {username?.charAt(0).toUpperCase()}
            </div>

            {open && (
              <div className="dropdown">

                <div onClick={() => navigate("/dashboard")}>
                  Dashboard
                </div>

                <div onClick={logout}>
                  Logout
                </div>

              </div>
            )}

          </div>
        )}

      </div>

    </nav>
  );
}

export default Navbar;