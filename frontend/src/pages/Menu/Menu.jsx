import './Menu.css'
import { useNavigate } from "react-router-dom";
import leaderboardBtn from "../../assets/button_leaderboard.png";
import profileBtn from "../../assets/button_profile.png";
import shopBtn from "../../assets/button_shop.png";
import startBtn from "../../assets/button_start.png";
import pointGem from '../../assets/pointGem.gif';
import default_profile_icon_darkmode from '../../assets/default_profile_icon_darkmode.png';
import settings_gear_icon_darkmode from '../../assets/settings_gear_icon_darkmode.png';
import { useEffect, useState } from 'react';
import { getCurrentUser } from '../../services/auth';
import LoginModal from '../../components/LoginModal';

function DiamondIcon() {
  return (
    <img src={pointGem} alt="Point Gem" width="50" height="50"/>
  );
}

function UserIcon() {
  return (
    <img src={default_profile_icon_darkmode} alt="Profile Icon" width="50" height="50"/>
  );
}

function SettingsIcon() {
  return (
    <img src={settings_gear_icon_darkmode} alt="Settings Icon" width="50" height="50"/>
  );
}

const menuItems = [
    { 
        image: startBtn,
        route: "/Puzzle",
        alt: "Start Operation to Mars"
    },
    {
        image: leaderboardBtn,
        route: "/Leaderboard",
        alt: "Leaderboard"
    },
    {
        image: profileBtn,
        route: "/Profile",
        alt: "Profile"
    },
    {
        image: shopBtn,
        route: "/Shop",
        alt: "Shop"
    }
];
export default function Menu() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [checkingAuth, setCheckingAuth] = useState(true);
    const [loginOpen, setLoginOpen] = useState(false);

    // Check authentication when the menu loads.
    useEffect(() => {
        let active = true;

        getCurrentUser()
            .then((currentUser) => {
                if (active) setUser(currentUser);
            })
            .catch(() => {
                if (active) setUser(null);
            })
            .finally(() => {
                if (active) setCheckingAuth(false);
            });

        return () => {
            active = false;
        };
    }, []);

    // All menu buttons use this check before navigating.
    function handleMenuClick(route) {
        if (!user) {
            setLoginOpen(true);
            return;
        }

        navigate(route);
    }

    return (
        <main className="menu-page">
            <div className="account">
                {user ? (
                    <>
                        <div
                            className="credits"
                            aria-label="points here"
                        >
                            <DiamondIcon />
                            <span>POINTS HERE</span>
                        </div>

                        <button
                            aria-label="Open profile"
                            onClick={() => handleMenuClick("/Profile")}
                        >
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
                        disabled={checkingAuth}
                        onClick={() => setLoginOpen(true)}
                    >
                        {checkingAuth ? 'Checking login…' : 'Login'}
                    </button>
                )}
            </div>

            <h1 className="menu-title">
                LOOP &amp; LEARN C++
            </h1>

            <div className="menu-buttons">
                {menuItems.map((item) => (
                    <button
                        className="menu-button"
                        key={item.alt}
                        disabled={checkingAuth}
                        onClick={() => handleMenuClick(item.route)}
                    >
                        <img src={item.image} alt={item.alt} />
                    </button>
                ))}
            </div>

            {loginOpen && (
                <LoginModal onClose={() => setLoginOpen(false)} />
            )}
        </main>
    );
}



