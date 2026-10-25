import './Profile.css';
import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from "react-router-dom";
import backBtn from "../../assets/button_back.png";
import logoutBtn from "../../assets/button_logout.png";
import loginBtn from "../../assets/button_login.png";
import TopRightControls from "../../components/TopRightControls.jsx";

export function AuthButton() {
    const { loginWithRedirect, logout, isAuthenticated, isLoading } = useAuth0();

    if (isLoading) return null;

    return isAuthenticated ? (
        <>
            <button
                className = "menu-button"
                aria-label="Log out"
                onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
                <img src={logoutBtn} alt="Logout" width="250" height="100" />
            </button>
        </>
    ) : (
        <button
            className = "menu-button"
            aria-label="Log in"
            onClick={() => loginWithRedirect()}>
            <img src={loginBtn} alt="Login" width="250" height="100" />
        </button>
    );
}

export default function Profile() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="page-top-controls"><TopRightControls /></div>
            <div className="back-button">
                <button
                onClick={() => navigate(-1)}>
                    <img src={backBtn} alt="Go back" width="150" />
                </button>
            </div>

            <h1>Profile Page</h1>
            <div>
                <AuthButton />
            </div>

        </div>
    );
}
