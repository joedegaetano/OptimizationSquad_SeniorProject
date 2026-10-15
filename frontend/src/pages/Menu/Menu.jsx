import './Menu.css'
import { useNavigate } from "react-router-dom";
import leaderboardBtn from "../../assets/button_leaderboard.png";
import profileBtn from "../../assets/button_profile.png";
import shopBtn from "../../assets/button_shop.png";
import startBtn from "../../assets/button_start.png";
import pointGem from '../../assets/pointGem.gif';
import logoutBtn from "../../assets/button_logout.png";
import loginBtn from "../../assets/button_login.png";
import default_profile_icon_darkmode from '../../assets/default_profile_icon_darkmode.png';
import settings_gear_icon_darkmode from '../../assets/settings_gear_icon_darkmode.png';
import { useAuth0 } from '@auth0/auth0-react';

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

export function AuthButton() {
    const { loginWithRedirect, logout, isAuthenticated, isLoading } = useAuth0();
    const navigate = useNavigate();

    if (isLoading) return null;

    return isAuthenticated ? (
        <button
            className="menu-button"
            aria-label="Log out"
            onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
            <img src={logoutBtn} alt="Logout" width="250" height="100" />
        </button>
    ) : (
        <button 
            className="menu-button"
            aria-label="Log in" 
            onClick={() => loginWithRedirect()}>
            <img src={loginBtn} alt="Login" width="250" height="100" />
        </button>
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
    
    return (
        <main className="menu-page">
            <div className="account">
                <div className="credits" aria-label="points here">
                    <DiamondIcon />
                    <span>POINTS HERE</span>
                </div>
                <button aria-label="Open profile">
                    <UserIcon />
                </button>
                <button aria-label="Open settings">
                    <SettingsIcon />
                </button>
            </div>
            
            <h1 className="menu-title">LOOP &amp; LEARN C++</h1>

            <div className="menu-buttons">
                {menuItems.map((item) => (
                    <button 
                        className="menu-button" 
                        key={item.alt} 
                        onClick= {() => navigate(item.route)}>
                        <img src={item.image}></img>
                    </button>
                ))} 
                <AuthButton />
            </div>
        </main>
    )
}
