import './Menu.css'
import { useNavigate } from "react-router-dom";

const menuItems = [
    "Start Operation to Mars", 
    "Leaderboard", 
    "Profile", 
    "Shop"
];

const routes = {
    "Start Operation to Mars": "/Puzzle",
    "Leaderboard": "/Leaderboard",
    "Profile": "/Profile",
    "Shop": "/Shop"
};

export default function Menu() {
    const navigate = useNavigate();

    function selectMenu(item) {
        if (routes[item]) {
            navigate(routes[item]);
        }
    }
    
    return (
        <main className="menu-page">
            <h1 className="menu-title">LOOP &amp; LEARN C++</h1>

            <div className="menu-buttons">
                {menuItems.map((item) => (
                    <button className="menu-button" key={item} onClick= {() => selectMenu(item)}>
                        {item}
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