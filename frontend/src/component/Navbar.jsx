import { Link } from "react-router-dom";
import { Search, Menu, UserRound, Globe } from "lucide-react";
import { useState } from "react";
// import Signup from "../Pages/Signup.jsx";
// import Login from "../Pages/Login.jsx";
import "./Navbar.css";
const popupStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "14px 18px",
  background: "white",
  border: "none",
  textAlign: "left",
  textDecoration: "none",
  color: "#222",
  fontSize: "14px",
  cursor: "pointer",
};

function Navbar() {
  const [destination, setDestination] = useState("");

  function handleSearch() {
    alert(destination.trim() ? `Searching for ${destination}` : "Please enter a destination");
  }

  return (
    <header className="navbar">
      <a href="/" className="navbar-logo">
        <span className="logo-symbol">⌂</span>
        <span>airbnb</span>
      </a>

      <nav className="navbar-links">
        <button className="navbar-link active">Stays</button>
        <button className="navbar-link">Experiences</button>
        <button className="navbar-link">Online Experiences</button>
      </nav>

      <div className="navbar-actions">
        <button className="host-link">Become a host</button>
        <button className="globe-link" aria-label="Language">
          <Globe size={20} />
        </button>

        <div className="profile-dropdown">
          <details>
            <summary className="profile-menu" aria-label="Profile menu">
              <Menu size={20} />
              <UserRound size={25} />
            </summary>

            <div
              style={{
                position: "absolute",
                top: "55px",
                right: "0",
                width: "240px",
                background: "#ffffff",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                border: "1px solid #eeeeee",
                padding: "8px 0",
                zIndex: 9999,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Link to="/signup" style={popupStyle}>
                Sign up
              </Link>

              <Link to="/login" style={popupStyle}>
                Log in
              </Link>

              <hr
                style={{
                  border: "none",
                  borderTop: "1px solid #eeeeee",
                  margin: "6px 0",
                }}
              />

              <button style={popupStyle}>Log out</button>
            </div>
          </details>
        </div>
      </div>

      <div className="navbar-search">
        <label className="search-destination">
          <span>Where</span>
          <input
            type="text"
            placeholder="Search destinations"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
        </label>

        <div className="search-divider" />

        <button className="search-option">
          <span>Check in</span>
          <small>Add dates</small>
        </button>

        <div className="search-divider" />

        <button className="search-option">
          <span>Check out</span>
          <small>Add dates</small>
        </button>

        <div className="search-divider" />

        <button className="search-option">
          <span>Who</span>
          <small>Add guests</small>
        </button>

        <button className="search-submit" onClick={handleSearch} aria-label="Search stays">
          <Search size={21} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
