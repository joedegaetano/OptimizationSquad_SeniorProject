import { BrowserRouter, Routes, Route } from "react-router-dom";

import Menu from './pages/Menu/Menu'
import Puzzle from './pages/Puzzle/Puzzle';
import Shop from './pages/Shop/Shop';
import Leaderboard from './pages/Leaderboard/Leaderboard';
import Profile from './pages/Profile/Profile';

function App() {
    return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Menu />} />
            <Route path="/Puzzle" element={<Puzzle />} />
            <Route path="/Shop" element={<Shop />} />
            <Route path="/Leaderboard" element={<Leaderboard />} />
            <Route path="/Profile" element={<Profile />} />
        </Routes>
    </BrowserRouter>
    );
}
export default App;
