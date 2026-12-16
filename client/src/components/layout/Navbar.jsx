import {Link} from "react-router-dom";
import SweetyLogo from "../SweetyLogo";
import "../../styles/Navbar.css";

function Navbar(){
    return(
        <header className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__brand" aria-label="logo">
                <SweetyLogo />
                </Link>
            </div>
        </header>
    )
}

export default Navbar;