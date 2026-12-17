import {Link,useNavigate} from "react-router-dom";
import SweetyLogo from "../SweetyLogo";
import { useState } from "react";
import "../../styles/Navbar.css";
import { useAuth } from "../../context/AuthContext";

function Navbar({showLogout=false}){

    const navigate = useNavigate();
    const { logout,isAuthenticated  } = useAuth();
    const [error, setError] = useState('');

    async function handleLogout() {
        setError('');

        try {
        await logout();
        navigate('/', { replace: true });
        } catch (error) {
        setError(error.message);
        }
    }
    return(
        <header className="navbar">
            <div className="navbar__container">
                <Link
                    to={isAuthenticated ? "/dashboard" : "/"}
                    className="navbar__brand"
                    aria-label="logo"
                    >
                        <SweetyLogo />
                        </Link>

                {showLogout && (
                        <div>
                        <button
                        type="button"
                        className="navbar__logout"
                        onClick={handleLogout}
                        >
                        Logout
                        </button>

                        {error && (
                        <p role="alert" className="auth-error">
                            {error}
                        </p>
                        )}
                    </div>
                    )}
            </div>
        </header>
    )
}

export default Navbar;