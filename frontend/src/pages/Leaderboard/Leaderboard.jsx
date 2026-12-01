import './Leaderboard.css';
import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import backBtn from "../../assets/button_back.png";
import TopRightControls from "../../components/TopRightControls.jsx";
import defaultProfileIcon from "../../assets/default_profile_icon_darkmode.png";
import { backgroundStyle } from '../../services/cosmetics.js';
import { useUserProfile } from '../../context/UserProfileContext.js';
import leaderboardBackgroundAudio from "../../assets/Scenes_Audio/Leaderboard-Background-Audio.mp4";
import mascotRobot from "../../assets/mascot_default_animation.gif";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
const avatarImages = Array.from({ length: 7 }, (_, index) => (
    new URL(`../../assets/Avatar${index + 1}.png`, import.meta.url).href
));

export default function Leaderboard() {
    const navigate = useNavigate();
    const { getAccessTokenSilently, isAuthenticated } = useAuth0();
    const { profile } = useUserProfile();
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isAuthenticated) {
            // oxlint-disable-next-line react/set-state-in-effect
            setLoading(false);
            return;
        }

        let cancelled = false;
        getAccessTokenSilently()
            .then((token) => fetch(`${API_URL}/api/leaderboard?limit=5`, {
                headers: { Authorization: `Bearer ${token}` },
            }))
            .then(async (response) => {
                const body = await response.json().catch(() => ({}));
                if (!response.ok) {
                    throw new Error(body.message || "Unable to load leaderboard");
                }
                return body.leaderboard;
            })
            .then((leaderboard) => {
                if (!cancelled) {
                    setEntries(leaderboard.slice(0, 5));
                    setError("");
                }
            })
            .catch((requestError) => {
                if (!cancelled) {
                    setError(requestError.message);
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [getAccessTokenSilently, isAuthenticated]);

    return (
        <main className="leaderboard-page" style={backgroundStyle(profile?.equipped?.backgrounds)}>

            <audio src={leaderboardBackgroundAudio} autoPlay />

            <div className="page-top-controls"><TopRightControls /></div>
            <button
                type="button"
                className="leaderboard-back-button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
            >
                <img src={backBtn} alt="" width="150" />
            </button>
            
            <div className="leaderboard-title">LEADERBOARD</div>

            <div className="leaderboard-content">

                <div className="leaderboard-mascot">
                    <img 
                        src={mascotRobot}
                        alt="cute robot"
                        className="leaderboard-mascot-image"
                    />

                    <div className="leaderboard-speech">
                        {entries.length > 0? (
                            <> 
                                Congratualations to 
                                <span className="leaderboard-winner">
                                    {entries[0].username}
                                </span>
                                for taking the #1 spot!
                            </>
                        ) : (
                            "Keep completing missions to climb the leaderboard!"
                        )}
                    </div>
                </div>

                <section className="leaderboard-card">
                    {loading && <p className="leaderboard-message">Loading leaderboard...</p>}
                    {!loading && error && <p className="leaderboard-message leaderboard-error" role="alert">{error}</p>}
                    {!loading && !error && entries.length === 0 && (
                        <p className="leaderboard-message">No scores have been recorded yet.</p>
                    )}
                    {!loading && !error && entries.length > 0 && (
                        <table className="leaderboard-table">
                            <thead>
                                <tr>
                                    <th scope="col">Rank</th>
                                    <th scope="col">User</th>
                                    <th scope="col">Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entries.map((entry) => (
                                    <tr key={entry.uid}>
                                        <td className="leaderboard-rank">#{entry.rank}</td>
                                        <td>
                                            <div className="leaderboard-user">
                                                <img
                                                    className="leaderboard-avatar"
                                                    src={avatarImages[(entry.avatarID ?? 1) - 1] || defaultProfileIcon}
                                                    alt=""
                                                />
                                                <span className="leaderboard-uid">{entry.username}</span>
                                            </div>
                                        </td>
                                        <td className="leaderboard-points">{entry.score}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </section>
            </div>
        </main>
    );
}
