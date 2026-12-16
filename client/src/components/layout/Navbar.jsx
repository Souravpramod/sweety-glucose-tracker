import {Link} from "react-router-dom";
import SweetyLogo from "../SweetyLogo";
import "../../styles/Navbar.css";

function Navbar({showLogout=false}){
    return(
        <header className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__brand" aria-label="logo">
                <SweetyLogo />
                </Link>

                {showLogout && (
                        <div>
                        
                        <Link to="/" className="navbar__logout">
                           Logout
                        </Link>
                        
                        </div>
                    )}
            </div>
        </header>
    )
}

export default Navbar;