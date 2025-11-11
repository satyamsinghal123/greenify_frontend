import logo from "../Assets/images/Logo.svg";
import { Link } from "react-router-dom";
import "../Navbar/Navbar.css"
function Navbar() {
  return (
    <div className="Navsection">
      <div className="logo">
        <Link to="/">
        <h1 className="ringbell">Greenify</h1>
        </Link>
      </div>
      <div className="Navlink">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/signup">
          <button>Signup</button>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
