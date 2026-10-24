import './Profile.css';
import { useNavigate } from "react-router-dom";
import { useAuth0 } from '@auth0/auth0-react';
import backBtn from "../../assets/button_back.png";
import logoutBtn from "../../assets/button_logout.png";
import loginBtn from "../../assets/button_login.png";

export function AuthButton() {
    const { loginWithRedirect, logout, isAuthenticated, isLoading } = useAuth0();
    const navigate = useNavigate();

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

const handleEraseProgress = () => {
    const confirm = window.confirm (
        "Are you sure you want to erase all progress? This cannot be undone."
    );

    if(confirm) {
        localStorage.clear();
        window.location.reload();
    }
};

export default function Profile() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="back-button">
                <button 
                onClick={() => navigate(-1)}>
                    <img src={backBtn} width="150"></img>
                </button>
            </div>

            <h1>Profile Page</h1>
            <div>
                <AuthButton />
            </div>

            <div>
                <button
                    type="button"
                    className="erase-progress-button"
                    onClick={handleEraseProgress}
                >
                    ERASE ALL PROGRESS
                </button>
                    
            </div>

        </div>
    );
}
