import './Menu.css'
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import leaderboardBtn from "../../assets/button_leaderboard.png";
import profileBtn from "../../assets/button_profile.png";
import mascotRobot from "../../assets/mascot_default_animation.gif";
import shopBtn from "../../assets/button_shop.png";
import startBtn from "../../assets/button_start.png";
import LoginModal from '../../components/LoginModal';
import TopRightControls from '../../components/TopRightControls.jsx';
import { useUserProfile } from '../../context/UserProfileContext.js';
import { backgroundStyle } from '../../services/cosmetics.js';
import menuBackgroundVideo from "../../assets/Scenes_Audio/Menu-Background-Audio.mp4";

const menuItems = [
  { image: startBtn, route: "/Puzzle", alt: "Start Operation to Mars" },
  { image: leaderboardBtn, route: "/Leaderboard", alt: "Leaderboard" },
  { image: shopBtn, route: "/Shop", alt: "Shop" }
];

const bypassAuth =
    import.meta.env.DEV && import.meta.env.VITE_BYPASS_AUTH === "true";

export default function Menu() {
    const navigate = useNavigate();
    const { error: authError, isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
    const { profile } = useUserProfile();
    const [loginOpen, setLoginOpen] = useState(false);
    const [loginError, setLoginError] = useState("");
    const [loginPending, setLoginPending] = useState(false);
    const hasAccess = bypassAuth || isAuthenticated;
    const displayedLoginError = loginError || authError?.message;

    async function handleLogin() {
        setLoginError("");
        setLoginPending(true);

        try {
            await loginWithRedirect({
                authorizationParams: {
                    redirect_uri: window.location.origin,
                    audience: import.meta.env.VITE_AUTH0_AUDIENCE,
                },
            });
        } catch (error) {
            console.error("Unable to start Auth0 login:", error);
            setLoginPending(false);
            setLoginError("Unable to start login. Check the browser console for details.");
        }
    }

    // All menu buttons use this check before navigating.
    function handleMenuClick(route) {
        if (!hasAccess) {
            setLoginOpen(true);
            return;
        }
        navigate(route);
    }

    return (
        <main className="menu-page" style={backgroundStyle(profile?.equipped?.backgrounds)}>

            <audio src={menuBackgroundVideo} autoPlay loop />

            <div className={hasAccess ? "page-top-controls" : "account"}>
                {hasAccess ? (
                    <>
                        <TopRightControls onNavigate={handleMenuClick} />
                    </>
                ) : (
                    <button
                        type="button"
                        className="login-button"
                        onClick={handleLogin}
                    >
                        {loginPending ? "Redirecting…" : "Login"}
                    </button>
                )}
            </div>

            {displayedLoginError && (
                <p className="login-error" role="alert">
                    {displayedLoginError}
                </p>
            )}

            <h1 className="menu-title">LOOP &amp; LEARN C++</h1>

            
            <div className="mascot-section">
                <p className="mascot-message">
                    {hasAccess 
                    ? "Welcome back, Commander! Ready for your next mission?"
                    : "Welcome! Log in or sign up to join to start your mission!"}
                </p>

                <img src={mascotRobot} alt="cute robot" className="menu-mascot"/>

            </div>


            <div className="menu-buttons">
                {menuItems.map((item) => (
                    <button
                        className="menu-button"
                        key={item.alt}
                        disabled={isLoading && !bypassAuth}
                        onClick={() => handleMenuClick(item.route)}
                    >
                        <img src={item.image} alt={item.alt} />
                    </button>
                ))}
            </div>

            {loginOpen && !hasAccess && (
                <LoginModal onClose={() => setLoginOpen(false)} />
            )}
        </main>
    );
}
