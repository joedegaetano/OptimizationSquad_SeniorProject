import './Shop.css'
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import TopRightControls from '../../components/TopRightControls.jsx';
import backBtn from "../../assets/button_back.png";
import buyBtn from "../../assets/button_buy.png";
import selectBtn from "../../assets/button_select.png";
import activeBtn from "../../assets/button_active.png";
import background1Img from "../../assets/background1.gif";
import background2Img from "../../assets/bakground2.png";
import catCostumeImg from "../../assets/mascot_cat_costume.png";
import turkeyCostumeImg from "../../assets/mascot_turkey_costume.png";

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

const STATUS_LABELS = {
  buy: "Buy",
  select: "Select",
  active: "Active",
};

export default function Shop() {
    const navigate = useNavigate();

    // TODO: replace this local state with data from backend.
    const [points, setPoints] = useState(500);
    const [ownedIds, setOwnedIds] = useState([]);
    const [activeIds, setActiveIds] = useState({
        backgrounds: null,
        mascot: null,
    });
    const [message, setMessage] = useState("");

    function getStatus(sectionId, item) {
        if (activeIds[sectionId] === item.id) return "active";
        if (ownedIds.includes(item.id)) return "select";
        return "buy";
    }

    function handleItemClick(sectionId, item) {
        const status = getStatus(sectionId, item);
        setMessage("");

        if (status === "active") return;

        if (status === "select") {
            setActiveIds((prev) => ({ ...prev, [sectionId]: item.id }));
            return;
        }

        if (points < item.price) {
            setMessage(`Not enough points for ${item.name}.`);
            return;
        }
        setPoints((prev) => prev - item.price);
        setOwnedIds((prev) => [...prev, item.id]);
    }

    return (
        <main className="shop-page">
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
                                        aria-disabled={status === "active" || cantAfford}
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