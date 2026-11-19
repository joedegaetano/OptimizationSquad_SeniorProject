import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Auth0Provider } from "@auth0/auth0-react";

import Menu from './pages/Menu/Menu'
import Puzzle from './pages/Puzzle/Puzzle';
import Shop from './pages/Shop/Shop';
import Leaderboard from './pages/Leaderboard/Leaderboard';
import Profile from './pages/Profile/Profile';
import Settings from './pages/Settings/Settings';
import { UserProfileProvider } from './context/UserProfileContext.jsx';
import { ProgressProvider } from './context/ProgressContext.jsx';
import { useEffect } from 'react';

function App() {
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        document.documentElement.dataset.theme =
            savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";
    }, []);

    return (
    <Auth0Provider
      domain="dev-zef0fb6elwendred.us.auth0.com"
      clientId="MrbfGZYf4pxBcuH6cJklTv2FMsNiOHVG"
      cacheLocation="localstorage"
      useRefreshTokens
      authorizationParams={{
          redirect_uri: window.location.origin,
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      }}
    >
        <BrowserRouter>
            <UserProfileProvider>
                <ProgressProvider>
                    <Routes>
                        <Route path="/" element={<Menu />} />
                        <Route path="/Puzzle" element={<Puzzle />} />
                        <Route path="/Shop" element={<Shop />} />
                        <Route path="/Leaderboard" element={<Leaderboard />} />
                        <Route path="/Profile" element={<Profile />} />
                        <Route path="/Settings" element={<Settings />} />
                    </Routes>
                </ProgressProvider>
            </UserProfileProvider>
        </BrowserRouter>
    </Auth0Provider>
    );
}
export default App;
