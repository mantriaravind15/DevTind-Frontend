
import { NavLink, useNavigate } from "react-router-dom";
import { Compass, Network, Inbox } from "lucide-react";
import Cookies from "js-cookie";
import "./navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const onLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login", { replace: true });
  };

  return (
    <nav className="nav-bar-container">
      <div className="nav-bar">
         <h2 className="logo" onClick={() => navigate("/feed")}>
              Dev<span>Tinder</span>
          </h2>
          <button
            className="logout-btn"
            onClick={onLogout}>
            Logout
          </button>
      </div>
        {/* Navigation */}
        <div className="nav-links">

          <NavLink to="/feed" className="nav-item">
            <Compass size={19} />
            <span>Discover</span>
          </NavLink>

          <NavLink to="/connections" className="nav-item">
            <Network size={19} />
            <span>My Network</span>
          </NavLink>

          <NavLink to="/requests" className="nav-item">
            <Inbox size={19} />
            <span>Invitations</span>
          </NavLink>
          <NavLink to="/subscription" className="nav-item">
            <Inbox size={19} />
            <span>Subscription</span>
          </NavLink>

        </div>
    </nav>
  );
};

export default Navbar;
