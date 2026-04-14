import { Link } from "react-router-dom";
import "./Nav.css";   // 🔴 VERY IMPORTANT

function Nav() {
  return (
    <nav className="navbar">
      <h2 className="logo">MyApp</h2>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/form">Form</Link></li>
        <li><Link to="/clock">Clock</Link></li>
        <li><Link to="/signal">Signal</Link></li>
      </ul>
    </nav>
  );
}

export default Nav;
