import { useEffect, useRef } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import './LoginModal.css';

export default function LoginModal({ onClose }) {
    const dialogRef = useRef(null);
    const { loginWithRedirect } = useAuth0();

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();

        return () => dialog.close();
    }, []);

    function handleOutsideClick(event) {
        if (event.target !== event.currentTarget) return;

        const bounds = event.currentTarget.getBoundingClientRect();

        const clickedOutside =
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom;

        if (clickedOutside) onClose();
    }

    return (
        <dialog
            ref={dialogRef}
            className="login-modal"
            aria-labelledby="login-title"
            aria-describedby="login-description"
            onClick={handleOutsideClick}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >
            <h2 id="login-title">Log in to continue</h2>

            <p id="login-description">
                Please log in or sign up to access the game, leaderboard,
                profile, and shop.
            </p>

            <button
                type="button"
                onClick={() => loginWithRedirect()}
                autoFocus
            >
                Log in
            </button>

            <button type="button" onClick={onClose}>
                Close
            </button>
        </dialog>
    );
}