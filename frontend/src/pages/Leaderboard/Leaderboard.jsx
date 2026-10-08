import './Leaderboard.css';
import { useNavigate } from "react-router-dom";
import backBtn from "../../assets/button_back.png";

export default function Leaderboard() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="back-button">
                <button 
                onClick={() => navigate(-1)}>
                    <img src={backBtn} width="150"></img>
                </button>
            </div>

            <h1>Leaderboard Page</h1>
        </div>
    );
}
