import './Shop.css';
import { useNavigate } from "react-router-dom";
import backBtn from "../../assets/button_back.png";
import TopRightControls from "../../components/TopRightControls.jsx";

export default function Shop() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="page-top-controls"><TopRightControls /></div>
            <div className="back-button">
                <button
                onClick={() => navigate(-1)}>
                    <img src={backBtn} alt="Go back" width="150" />
                </button>
            </div>

            <h1>Shop Page</h1>
        </div>
    );
}
