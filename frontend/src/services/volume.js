const VOLUME_KEY = "volume";

// Saved volume from 0 to 1, defaulting to full volume.
export function getVolume() {
    const saved = localStorage.getItem(VOLUME_KEY);
    const volume = Number(saved);
    return saved !== null && volume >= 0 && volume <= 1 ? volume : 1;
}

export function setVolume(volume) {
    localStorage.setItem(VOLUME_KEY, String(volume));
}

const MUTED_KEY = "muted";

export function getMuted() {
    return localStorage.getItem(MUTED_KEY) === "true";
}

export function setMuted(muted) {
    localStorage.setItem(MUTED_KEY, String(muted));
}

// Use as ref={applyVolume} on <video> and <audio> so they start at the saved volume.
export function applyVolume(element) {
    if (element) {
        element.volume = getVolume();
    }
}
