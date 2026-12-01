import './Shop.css'
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';
import { useAuth0 } from "@auth0/auth0-react";
import TopRightControls from '../../components/TopRightControls.jsx';
import { useUserProfile } from "../../context/UserProfileContext.js";
import { backgroundStyle } from "../../services/cosmetics.js";
import backBtn from "../../assets/button_back.png";
import buyBtn from "../../assets/button_buy.png";
import selectBtn from "../../assets/button_select.png";
import activeBtn from "../../assets/button_active.png";
import background1Img from "../../assets/background1.gif";
import background2Img from "../../assets/bakground2.png";
import catCostumeImg from "../../assets/mascot_cat_costume.png";
import turkeyCostumeImg from "../../assets/mascot_turkey_costume.png";
import shopBackgroundVideo from "../../assets/Scenes_Audio/Shop-Background-Audio.mp4";


const buttonImages = {
  buy: buyBtn,
  select: selectBtn,
  active: activeBtn,
};

const shopSections = [
  {
    id: "backgrounds",
    title: "Backgrounds",
    items: [
      {
        id: "bg-1",
        name: "Nova",
        image: background1Img,
        price: 100,
      },
      {
        id: "bg-2",
        name: "Solar System",
        image: background2Img,
        price: 250,
      },
    ],
  },
  {
    id: "mascot",
    title: "Mascot Cosmetics",
    items: [
      {
        id: "cosmetic-1",
        name: "Cat Costume",
        image: catCostumeImg,
        price: 150,
      },
      {
        id: "cosmetic-2",
        name: "Turkey Costume",
        image: turkeyCostumeImg,
        price: 300,
      },
    ],
  },
];

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const STATUS_LABELS = {
  buy: "Buy",
  select: "Select",
  active: "Active",
};

export default function Shop() {
    const navigate = useNavigate();

    const { getAccessTokenSilently, isAuthenticated } = useAuth0();
    const { profile, setProfile } = useUserProfile();
    const points = profile?.points ?? 0;
    const [ownedIds, setOwnedIds] = useState([]);
    const [activeIds, setActiveIds] = useState({
        backgrounds: null,
        mascot: null,
    });
    const [message, setMessage] = useState("");

    async function shopRequest(path, method = "GET") {
        const response = await fetch(`${API_URL}/api/shop${path}`, {
            method,
            headers: { Authorization: `Bearer ${await getAccessTokenSilently()}` },
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(body.message || "Shop request failed");
        }
        return body;
    }

    useEffect(() => {
        if (!isAuthenticated) {
            return;
        }
        shopRequest("")
            .then((body) => {
                setOwnedIds(body.owned);
                setActiveIds((prev) => ({ ...prev, ...body.active }));
            })
            .catch((error) => setMessage(error.message));
        // oxlint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthenticated]);

    function getStatus(sectionId, item) {
        if (activeIds[sectionId] === item.id) return "active";
        if (ownedIds.includes(item.id)) return "select";
        return "buy";
    }

    async function handleItemClick(sectionId, item) {
        const status = getStatus(sectionId, item);
        setMessage("");

        try {
            if (status === "active") {
                await shopRequest(`/${item.id}/deselect`, "POST");
                setActiveIds((prev) => ({ ...prev, [sectionId]: null }));
                setProfile((prev) => ({
                    ...prev,
                    equipped: { ...prev?.equipped, [sectionId]: null },
                }));
                return;
            }

            if (status === "select") {
                await shopRequest(`/${item.id}/select`, "POST");
                setActiveIds((prev) => ({ ...prev, [sectionId]: item.id }));
                setProfile((prev) => ({
                    ...prev,
                    equipped: { ...prev?.equipped, [sectionId]: item.id },
                }));
                return;
            }

            const body = await shopRequest(`/${item.id}/buy`, "POST");
            setOwnedIds((prev) => [...prev, item.id]);
            setProfile((prev) => ({ ...prev, points: body.points }));
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <main className="shop-page" style={backgroundStyle(activeIds.backgrounds)}>

            <audio src={shopBackgroundVideo} autoPlay loop />
            
            <div className="page-top-controls">
                <TopRightControls onNavigate={navigate} />
            </div>

            <button
                type="button"
                className="shop-back-button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
            >
                <img src={backBtn} alt="" width="150" />
            </button>

            <h1 className="shop-title">SHOP</h1>

            <p className="shop-points">Points: {points}</p>

            {message && (
                <p className="shop-message" role="alert">
                    {message}
                </p>
            )}

            <div className="shop-sections">
            {shopSections.map((section) => (
                <section className="shop-section" key={section.id}>
                    <h2 className="shop-section-title">{section.title}</h2>

                    <div className={`shop-items shop-items-${section.id}`}>
                        {section.items.map((item) => {
                            const status = getStatus(section.id, item);
                            const cantAfford = status === "buy" && points < item.price;

                            return (
                                <div className="shop-item" key={item.id}>
                                    <img
                                        className="shop-item-preview"
                                        src={item.image}
                                        alt={item.name}
                                    />

                                    <p className="shop-item-name">{item.name}</p>

                                    <button
                                        type="button"
                                        className={`shop-button shop-button-${status}${cantAfford ? " shop-button-locked" : ""}`}
                                        aria-disabled={cantAfford}
                                        onClick={() => handleItemClick(section.id, item)}
                                    >
                                        <img
                                            src={buttonImages[status]}
                                            alt={`${STATUS_LABELS[status]} ${item.name}`}
                                        />
                                    </button>

                                    {status === "buy" && (
                                        <p className="shop-item-price">{item.price} points</p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </section>
            ))}
            </div>
        </main>
    );
}
