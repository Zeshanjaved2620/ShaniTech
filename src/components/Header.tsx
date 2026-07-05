import ThemeToggle from "../components/ThemeToggle";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../src/context/AuthContext";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
 const { user, loading, logout } = useAuth();

if (loading) {
  return null;
}

  return (
    <>
      <div id="progress"></div>

      <header className={scrolled ? "scrolled" : ""}>
        <div className="wrap nav">
          <div className="logo">
            <span className="mark">
              <svg viewBox="0 0 30 30" fill="none">
                <circle
                  cx="15"
                  cy="15"
                  r="13.5"
                  stroke="#59E8C4"
                  strokeWidth="1.4"
                  opacity="0.5"
                />
                <path
                  d="M6 15 L11 15 L13 9 L17 21 L19 15 L24 15"
                  stroke="#59E8C4"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            ZESHAN <span className="slash">//</span>
            <span className="sub">TECH</span>
          </div>

          <nav className="navlinks">
            <a href="#featured">Home</a>
            <a href="#articles">Articles</a>
            <a href="#categories">Categories</a>
               {user ? (
  <>
    <Link to="/profile" className="user-name">
  {user.displayName || user.email}
</Link>

    <button
      className="logout-btn"
      onClick={logout}
    >
      Logout
    </button>
  </>
) : (
  <>
    <Link to="/login">Login</Link>

    <Link to="/signup">
      Sign Up
    </Link>
  </>
)}
            <a href="#about">About</a>
          </nav>

          <a href="#newsletter" className="btn btn-primary">
            Subscribe
          </a>
          <ThemeToggle />
        </div>
      </header>
    </>
  );
};

export default Header;