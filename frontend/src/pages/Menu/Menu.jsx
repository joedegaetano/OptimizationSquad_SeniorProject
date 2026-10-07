import './Menu.css'

function Menu() {
    return (
        <main className="menu-page">
            <h1 className="menu-title">Loop &amp; Learn C++</h1>

            <div className="menu-buttons">
                <button className="menu-button">
                    Operation to Mars
                </button>

                <button className="menu-button">
                    Leaderboard
                </button>

                <button className="menu-button">
                    Settings
                </button>

                <button className="menu-button">
                    Shop
                </button>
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

export default Menu