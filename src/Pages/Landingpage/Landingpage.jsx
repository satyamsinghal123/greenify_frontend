import "../Landingpage/Landingpage.css";
import {Link} from 'react-router-dom'
function Landingpage() {
  return (
    <div className="Landingpage-container ">

      <div className="blc"></div>
      
      <div className="Landingpage-text-container">
      <h1 className="ringbell">Greenify</h1>

        <h3>
          Your peace is found in the soil. Your tribe is here. Join Greenify to
          breathe deep, share the calm, and guard the green.
        </h3>

        <div className="Navlink-landing">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/signup">
          <button>Signup</button>
        </Link>
      </div>
      </div>
      
    </div>
  );
}

export default Landingpage;
