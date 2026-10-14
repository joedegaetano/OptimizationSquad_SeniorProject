import './Profile.css';
import { useNavigate } from "react-router-dom";
import { useAuth0, withAuthenticationRequired } from '@auth0/auth0-react';
import backBtn from "../../assets/button_back.png";
import { AuthButton } from "../Menu/Menu.jsx";

function Profile() {
    const navigate = useNavigate();
    const { user, logout } = useAuth0();

    return (
        <div>
            <div className="back-button">
                <button onClick={() => navigate(-1)}>
                    <img src={backBtn} width="150" alt="Back" />
                </button>
            </div>

            <h1>Profile Page</h1>

            <div className="profile-info">
                <img
                    src={user.picture}
                    alt={user.name}
                    width="100"
                    height="100"
                    referrerPolicy="no-referrer"
                />
                <h2>{user.name}</h2>
                <p>{user.email}</p>

                <AuthButton />
            </div>
        </div>
    );
}

export default withAuthenticationRequired(Profile, {
    onRedirecting: () => <p>Redirecting to login...</p>,
});