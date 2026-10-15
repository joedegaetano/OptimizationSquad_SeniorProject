import './Menu.css'
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import leaderboardBtn from "../../assets/button_leaderboard.png";
import profileBtn from "../../assets/button_profile.png";
import shopBtn from "../../assets/button_shop.png";
import startBtn from "../../assets/button_start.png";
import pointGem from '../../assets/pointGem.gif';
import default_profile_icon_darkmode from '../../assets/default_profile_icon_darkmode.png';
import settings_gear_icon_darkmode from '../../assets/settings_gear_icon_darkmode.png';
import LoginModal from '../../components/LoginModal';

function DiamondIcon() {
  return <img src={pointGem} alt="Point Gem" width="50" height="50" />;
}

function UserIcon() {
  return <img src={default_profile_icon_darkmode} alt="Profile Icon" width="50" height="50" />;
}

function SettingsIcon() {
  return <img src={settings_gear_icon_darkmode} alt="Settings Icon" width="50" height="50" />;
}

const menuItems = [
  { image: startBtn, route: "/Puzzle", alt: "Start Operation to Mars" },
  { image: leaderboardBtn, route: "/Leaderboard", alt: "Leaderboard" },
  { image: profileBtn, route: "/Profile", alt: "Profile" },
  { image: shopBtn, route: "/Shop", alt: "Shop" }
];

export default function Menu() {
    const navigate = useNavigate();
    const { isAuthenticated, isLoading } = useAuth0();
    const [loginOpen, setLoginOpen] = useState(false);

    // All menu buttons use this check before navigating.
    function handleMenuClick(route) {
        if (!isAuthenticated) {
            setLoginOpen(true);
            return;
        }
        navigate(route);
    }

    return (
        <main className="menu-page">
            <div className="account">
                {isAuthenticated ? (
                    <>
                        <div className="credits" aria-label="points here">
                            <DiamondIcon />
                            <span>POINTS HERE</span>
                        </div>

                        <button aria-label="Open profile" onClick={() => handleMenuClick("/Profile")}>
                            <UserIcon />
                        </button>

                        <button aria-label="Open settings">
                            <SettingsIcon />
                        </button>
                    </>
                ) : (
                    <button
                        type="button"
                        className="login-button"
                        disabled={isLoading}
                        onClick={() => setLoginOpen(true)}
                    >
                        {isLoading ? 'Checking login…' : 'Login'}
                    </button>
                )}
            </div>

            <h1 className="menu-title">LOOP &amp; LEARN C++</h1>

            <div className="menu-buttons">
                {menuItems.map((item) => (
                    <button
                        className="menu-button"
                        key={item.alt}
                        disabled={isLoading}
                        onClick={() => handleMenuClick(item.route)}
                    >
                        <img src={item.image} alt={item.alt} />
                    </button>
                ))}
            </div>

            {loginOpen && !isAuthenticated && (
                <LoginModal onClose={() => setLoginOpen(false)} />
            )}
        </main>
    );
}