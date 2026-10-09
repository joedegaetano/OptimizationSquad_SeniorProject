import './Puzzle.css';
import { useNavigate } from "react-router-dom";
import backBtn from "../../assets/button_back.png";

export default function Puzzle() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="back-button">
                <button 
                onClick={() => navigate(-1)}>
                    <img src={backBtn} width="150"></img>
                </button>
            </div>

            <h1>Puzzle Page</h1>
        </div>
    );
}
