import './Menu.css'
import { useNavigate } from "react-router-dom";
import leaderboardBtn from "../../assets/button_leaderboard.png";
import profileBtn from "../../assets/button_profile.png";
import shopBtn from "../../assets/button_shop.png";
import startBtn from "../../assets/button_start.png";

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

            </div>
            <div className="user-status">
                <div className="points">
                    ⭐ 0 Points
                </div>

                <div className="avatar-placeholder">
                    ?
                </div>
            </div>
        </main>
    )
}
