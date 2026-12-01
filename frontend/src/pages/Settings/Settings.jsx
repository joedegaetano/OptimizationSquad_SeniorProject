import "./Settings.css";
import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import backBtn from "../../assets/button_back.png";
import logoutBtn from "../../assets/button_logout.png";
import loginBtn from "../../assets/button_login.png";
import resetBtn from "../../assets/button_reset.png";
import { useUserProfile } from "../../context/UserProfileContext.js";
import { useProgress } from "../../context/ProgressContext.js";
import TopRightControls from "../../components/TopRightControls.jsx";
import { getVolume, setVolume as saveVolume } from "../../services/volume.js";

const avatars = Array.from({ length: 7 }, (_, index) => ({
    id: index + 1,
    src: new URL(`../../assets/Avatar${index + 1}.png`, import.meta.url).href,
}));

function getInitialTheme() {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";
}

export function AuthButton() {
        const { loginWithRedirect, logout, isAuthenticated, isLoading } = useAuth0();
    
        if (isLoading) return null;
    
        return isAuthenticated ? (
            <>
                <button
                    className = "menu-button"
                    aria-label="Log out"
                    onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
                    <img src={logoutBtn} alt="Logout" width="167" height="67" />
                </button>
            </>
        ) : (
            <button
                className = "menu-button"
                aria-label="Log in"
                onClick={() => loginWithRedirect()}>
                <img src={loginBtn} alt="Login" width="167" height="67" />
            </button>
        );
    }

export default function Settings() {
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth0();
    const { profile, profileError, updateAvatar, refreshProfile } = useUserProfile();
    const { resetProgress } = useProgress();
    const [theme, setTheme] = useState(getInitialTheme);
    const [volume, setVolume] = useState(getVolume);
    const [selectedAvatarID, setSelectedAvatarID] = useState(null);
    const [avatarError, setAvatarError] = useState("");
    const [savingAvatar, setSavingAvatar] = useState(false);
    const [resetError, setResetError] = useState("");
    const [resettingProgress, setResettingProgress] = useState(false);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        saveVolume(volume);
    }, [volume]);

    function handleAvatarChange(avatarID) {
        setAvatarError("");
        setSelectedAvatarID(avatarID);
    }

    const currentAvatarID = selectedAvatarID ?? profile?.avatarID ?? 1;

    async function handleSaveAvatar() {
        if (currentAvatarID === null || currentAvatarID === profile?.avatarID) {
            return;
        }

        setAvatarError("");
        setSavingAvatar(true);
        try {
            await updateAvatar(currentAvatarID);
        } catch (error) {
            setAvatarError(error.message);
        } finally {
            setSavingAvatar(false);
        }
    }

    async function handleResetProgress() {
        if (!isAuthenticated) {
            setResetError("You must be signed in to reset progress.");
            return;
        }

        const confirmed = window.confirm(
            "Reset all progress and attempt history? This cannot be undone.",
        );

        if (!confirmed) {
            return;
        }

        setResetError("");
        setResettingProgress(true);

        try {
            await resetProgress();
            await refreshProfile();
            localStorage.removeItem("completedTaskIndex");
            localStorage.removeItem("completedTutorials");
            localStorage.removeItem("introSeen");
        } catch (error) {
            setResetError(error.message);
        } finally {
            setResettingProgress(false);
        }
    }

    const displayName = user?.name || user?.nickname || "Guest";
    const email = user?.email || "Not available";
    const username = user?.username || user?.nickname || user?.email || "Not available";

    return (
        <main className="settings-page">
            <div className="page-top-controls"><TopRightControls /></div>
            <button className="settings-back-button" onClick={() => navigate(-1)} aria-label="Go back">
                <img src={backBtn} alt="" width="150" />
            </button>

            <div className="settings-title">USER SETTINGS</div>

            <section className="settings-card">

                <div className="settings-columns">
                    <div className="settings-column">
                        <section className="settings-section">
                            <h2>CHOOSE YOUR AVATAR</h2>
                            <div className="avatar-grid" role="radiogroup" aria-label="Choose your avatar">
                                {avatars.map((avatar) => (
                                    <button
                                        className={`avatar-option ${currentAvatarID === avatar.id ? "selected" : ""}`}
                                        key={avatar.id}
                                        type="button"
                                        role="radio"
                                        aria-checked={currentAvatarID === avatar.id}
                                        disabled={!isAuthenticated || savingAvatar}
                                        onClick={() => handleAvatarChange(avatar.id)}
                                    >
                                        <img src={avatar.src} alt={`Avatar ${avatar.id}`} />
                                    </button>
                                ))}
                            </div>
                            <button
                                className="save-avatar-button"
                                type="button"
                                disabled={
                                    !isAuthenticated ||
                                    savingAvatar ||
                                    currentAvatarID === null ||
                                    currentAvatarID === profile?.avatarID
                                }
                                onClick={handleSaveAvatar}
                            >
                                {savingAvatar ? "Saving..." : "Save avatar"}
                            </button>
                            {avatarError && <p className="settings-error" role="alert">{avatarError}</p>}
                            {profileError && <p className="settings-error" role="alert">{profileError}</p>}
                        </section>

                        <section className="settings-section account-details">
                            <h2>YOUR INFORMATION</h2>
                            <dl>
                                <div><dt>Name</dt><dd>{displayName}</dd></div>
                                <div><dt>Email</dt><dd>{email}</dd></div>
                                <div><dt>Username</dt><dd>{username}</dd></div>
                                <div><dt>Points</dt><dd>{profile?.points ?? 0}</dd></div>
                                <div>
                                    <dt>Your avatar</dt>
                                    <dd>
                                        {profile ? (
                                            <img
                                                className="current-avatar"
                                                src={avatars[(profile?.avatarID ?? 1) - 1]?.src}
                                                alt="Your avatar"
                                            />
                                        ) : (
                                            "Not selected"
                                        )}
                                    </dd>
                                </div>
                            </dl>
                        </section>
                    </div>

                    <div className="settings-column">
                        <section className="settings-section">
                            <h2>APPEARANCE</h2>
                            <div className="theme-options" role="radiogroup" aria-label="Choose a color theme">
                                {["light", "dark"].map((option) => (
                                    <label key={option} className={`theme-option ${theme === option ? "selected" : ""}`}>
                                        <input
                                            type="radio"
                                            name="theme"
                                            value={option}
                                            checked={theme === option}
                                            onChange={() => setTheme(option)}
                                        />
                                        {option === "light" ? "Light mode" : "Dark mode"}
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section className="settings-section">
                            <h2>SOUND</h2>
                            <label className="volume-control">
                                Volume
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={Math.round(volume * 100)}
                                    onChange={(event) => setVolume(Number(event.target.value) / 100)}
                                />
                                <span>{Math.round(volume * 100)}%</span>
                            </label>
                        </section>

                        <section className="settings-section settings-danger-zone">
                            <h2>RESET PROGRESS</h2>
                            <p>Delete your saved checkpoint and all previous task attempts.</p>
                            <button
                                className="reset-progress-button"
                                type="button"
                                disabled={!isAuthenticated || resettingProgress}
                                onClick={handleResetProgress}
                            >
                                <img src={resetBtn} alt=""/>
                                {resettingProgress ? "Resetting..." : ""}
                            </button>
                            {resetError && <p className="settings-error" role="alert">{resetError}</p>}
                        </section>

                        <section className="settings-section settings-logout-section">
                            <h2>SIGN OUT</h2>
                            <p>End your session and return to the main menu.</p>
                            <AuthButton />
                        </section>
                    </div>
                </div>
            </section>
        </main>
    );
}
