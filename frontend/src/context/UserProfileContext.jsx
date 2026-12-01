
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { UserProfileContext } from "./UserProfileContext.js";

export function UserProfileProvider({ children }) {
    const {
        getAccessTokenSilently,
        isAuthenticated,
        isLoading,
        user
    } = useAuth0();

    const profileUid =
        user?.["https://localhost:5173/username"] ||
        user?.nickname ||
        user?.name ||
        user?.email;

    const [profile, setProfile] = useState(null);
    const [profileError, setProfileError] = useState("");

    // Get an access token specifically for the backend API
    const getBackendToken = useCallback(async () => {
        return await getAccessTokenSilently({
            authorizationParams: {
                audience: import.meta.env.VITE_AUTH0_AUDIENCE,
                scope: "openid profile email",
            },
        });
    }, [getAccessTokenSilently]);

    // Initialize user profile
    useEffect(() => {
        if (
            isLoading ||
            !isAuthenticated ||
            typeof profileUid !== "string" ||
            profileUid.trim() === ""
        ) {
            return;
        }

        let cancelled = false;

        const initializeProfile = async () => {
            try {
                const token = await getBackendToken();

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/user-profile/ensure`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                            username: profileUid,
                        }),
                    }
                );

                const body = await response.json().catch(() => ({}));

                if (!response.ok) {
                    throw new Error(
                        body.message || "Profile initialization failed"
                    );
                }

                // Equipped shop items; the game still works without them if this fails.
                const shop = await fetch(
                    `${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/shop`,
                    { headers: { Authorization: `Bearer ${token}` } }
                )
                    .then((shopResponse) => (shopResponse.ok ? shopResponse.json() : {}))
                    .catch(() => ({}));

                if (!cancelled) {
                    setProfile({
                        ...body.profile,
                        avatarID: body.profile?.avatarID ?? 1,
                        equipped: shop.active ?? {},
                    });

                    setProfileError("");
                }
            } catch (error) {
                if (!cancelled) {
                    console.error(
                        "Unable to initialize user profile:",
                        error
                    );

                    setProfile(null);
                    setProfileError(error.message);
                }
            }
        };

        initializeProfile();

        return () => {
            cancelled = true;
        };

    }, [
        getBackendToken,
        isAuthenticated,
        isLoading,
        profileUid
    ]);

    // Refresh profile data from the backend
    const refreshProfile = useCallback(async () => {
    if (!isAuthenticated || typeof profileUid !== "string") {
        throw new Error("You must be signed in to refresh your profile.");
    }

    const token = await getBackendToken();

    const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/user-profile/ensure`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                username: profileUid,
            }),
        }
    );

    const body = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(body.message || "Unable to refresh profile");
    }

    setProfile((previous) => ({
        ...previous,
        ...body.profile,
        avatarID: body.profile?.avatarID ?? 1,
    }));

    }, [getBackendToken, isAuthenticated, profileUid]);


    // Update avatar
    const updateAvatar = useCallback(async (avatarID) => {
        if (!isAuthenticated || typeof profileUid !== "string") {
            throw new Error(
                "You must be signed in to change your avatar."
            );
        }

        const token = await getBackendToken();

        const response = await fetch(
            `${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/user-profile/avatar`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ avatarID }),
            }
        );

        const body = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                body.message || "Unable to update avatar"
            );
        }

        const nextProfile = {
            ...body.profile,
            avatarID: body.profile?.avatarID ?? 1,
        };

        setProfile((previous) => ({ ...previous, ...nextProfile }));

        return nextProfile;

    }, [getBackendToken, isAuthenticated, profileUid]);

    const value = useMemo(
        () => ({
            profile,
            profileError,
            updateAvatar,
            refreshProfile,
            setProfile,
        }),
        [profile, profileError, updateAvatar, refreshProfile]
    );

    return (
        <UserProfileContext.Provider value={value}>
            {children}
        </UserProfileContext.Provider>
    );
}
