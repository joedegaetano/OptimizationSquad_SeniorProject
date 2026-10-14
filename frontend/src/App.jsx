import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Auth0Provider } from "@auth0/auth0-react";

import Menu from './pages/Menu/Menu'
import Puzzle from './pages/Puzzle/Puzzle';
import Shop from './pages/Shop/Shop';
import Leaderboard from './pages/Leaderboard/Leaderboard';
import Profile from './pages/Profile/Profile';

function App() {
    return (
        <Auth0Provider
            domain="dev-zef0fb6elwendred.us.auth0.com"
            clientId="MrbfGZYf4pxBcuH6cJklTv2FMsNiOHVG"
            authorizationParams={{ redirect_uri: window.location.origin }}
        >
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Menu />} />
                    <Route path="/Puzzle" element={<Puzzle />} />
                    <Route path="/Shop" element={<Shop />} />
                    <Route path="/Leaderboard" element={<Leaderboard />} />
                    <Route path="/Profile" element={<Profile />} />
                </Routes>
            </BrowserRouter>
        </Auth0Provider>
    );
}
export default App;
