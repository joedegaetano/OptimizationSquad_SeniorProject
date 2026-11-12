import "./TopRightControls.css";
import { useNavigate } from "react-router-dom";
import pointGem from "../assets/pointGem.gif";
import defaultProfileIcon from "../assets/default_profile_icon_darkmode.png";
import settingsIcon from "../assets/settings_gear_icon_darkmode.png";
import { useUserProfile } from "../context/UserProfileContext.js";
import { User } from "@auth0/auth0-react";

const avatarImages = Array.from({ length: 7 }, (_, index) => (
    new URL(`../assets/Avatar${index + 1}.png`, import.meta.url).href
));

function UserIcon({ avatarID }) {
    return (
        <img
            src={avatarImages[avatarID - 1] || defaultProfileIcon}
            alt="Profile Icon"
            width="50"
            height="50"
            style={{
                width: "40px",
                height: "40px",
                minWidth: "50px",
                flexShrink: 0,
                objectFit: "contain",
                display: "block",
            }}
        />
    );
}

export default function TopRightControls({ onNavigate }) {
    const navigate = useNavigate();
    const { profile } = useUserProfile();
    const navigateTo = onNavigate || navigate;

    return (
        <div className="top-right-controls">
            <div className="top-right-controls__credits" aria-label="points">
                <img src={pointGem} alt="Point Gem" width="50" height="50" />
                <span>{profile?.points ?? 0} POINTS</span>
            </div>

            <button
                className="top-right-controls__button"
                type="button"
                aria-label="Open profile"
                onClick={() => navigateTo("/Profile")}
            >
                <UserIcon avatarID={profile?.avatarID} />
            </button>

            <button
                className="top-right-controls__button"
                type="button"
                aria-label="Open settings"
                onClick={() => navigateTo("/Settings")}
            >
                <img src={settingsIcon} alt="Settings Icon" width="50" height="50" />
            </button>
        </div>
    );
}
