import { Link, NavLink } from "react-router-dom";
import { FiBriefcase, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/authState";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <header className="top-nav">
      <div className="container nav-content">
        <Link to="/" className="brand" aria-label="ProConnect Home">
          <FiBriefcase className="brand-icon" />
          <span>ProConnect</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <a href="#categories" className="nav-link">Categories</a>
          <a href="#professionals" className="nav-link">Professionals</a>
          <NavLink to="/services" className={navClass}>Services</NavLink>
          {currentUser && <NavLink to="/dashboard" className={navClass}>Dashboard</NavLink>}
          {currentUser && <NavLink to="/profile" className={navClass}>Profile</NavLink>}
        </nav>

        <div className="nav-actions">
          {currentUser ? (
            <>
              <Link to="/profile" className="user-pill" aria-label="Open profile">
                <img src={currentUser.avatar} alt={currentUser.name} />
                <span>{currentUser.name}</span>
              </Link>

              <button type="button" className="logout-button" onClick={logout}>
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <Link to="/auth" className="auth-button">
              Login / Sign Up
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;