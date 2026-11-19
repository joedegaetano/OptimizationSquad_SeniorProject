import background1Img from "../assets/background1.gif";
import background2Img from "../assets/bakground2.png";
import catCostumeImg from "../assets/mascot_cat_costume.png";
import turkeyCostumeImg from "../assets/mascot_turkey_costume.png";

// Shop item IDs mapped to the image used when the item is equipped.
export const BACKGROUND_IMAGES = {
    "bg-1": background1Img,
    "bg-2": background2Img,
};

export const MASCOT_COSTUMES = {
    "cosmetic-1": catCostumeImg,
    "cosmetic-2": turkeyCostumeImg,
};

// Inline style that swaps a page's background for the equipped one.
export function backgroundStyle(itemId) {
    const image = BACKGROUND_IMAGES[itemId];
    return image ? { backgroundImage: `url(${image})`, imageRendering: "pixelated" } : undefined;
}
