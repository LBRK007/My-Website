import { Link } from "react-router-dom";
import "./Navbar.css";
function Navbar() {
  return (
    <nav>
      <Link to="/" className="logo">
        MyWebsite
      </Link>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          {" "}
          <Link to="/service">Services</Link>{" "}
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      <Link to="/login" className="logout-btn">
        Logout
      </Link>
    </nav>
  );
}

export default Navbar;
