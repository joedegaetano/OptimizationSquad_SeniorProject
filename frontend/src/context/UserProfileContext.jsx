import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { UserProfileContext } from "./UserProfileContext.js";

export function UserProfileProvider({ children }) {
    const { getAccessTokenSilently, isAuthenticated, user } = useAuth0();
    const profileUid = user?.sub;
    const username = user?.preferred_username || user?.nickname || user?.name || user?.email;
    const [profile, setProfile] = useState(null);
    const [profileError, setProfileError] = useState("");

    useEffect(() => {
        if (!isAuthenticated || typeof profileUid !== "string" || profileUid.trim() === "") {
            return;
        }

        let cancelled = false;

        getAccessTokenSilently()
            .then((token) => fetch(
                `${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/user-profile/ensure`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ username }),
                },
            ))
            .then(async (response) => {
                const body = await response.json().catch(() => ({}));

                if (!response.ok) {
                    throw new Error(body.message || "Profile initialization failed");
                }

                return body.profile;
            })
            .then((nextProfile) => {
                if (!cancelled) {
                    setProfile({
                        ...nextProfile,
                        avatarID: nextProfile?.avatarID ?? 1,
                    });
                    setProfileError("");
                }
            })
            .catch((error) => {
                if (!cancelled) {
                    console.error("Unable to initialize user profile:", error);
                    setProfile(null);
                    setProfileError(error.message);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [getAccessTokenSilently, isAuthenticated, profileUid, username]);

    const updateAvatar = useCallback(async (avatarID) => {
        if (!isAuthenticated || typeof profileUid !== "string") {
            throw new Error("You must be signed in to change your avatar.");
        }

        const token = await getAccessTokenSilently();
        const response = await fetch(
            `${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/user-profile/avatar`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ avatarID }),
            },
        );
        const body = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(body.message || "Unable to update avatar");
        }

        const nextProfile = {
            ...body.profile,
            avatarID: body.profile?.avatarID ?? 1,
        };
        setProfile(nextProfile);
        return nextProfile;
    }, [getAccessTokenSilently, isAuthenticated, profileUid]);

    const value = useMemo(
        () => ({ profile, profileError, updateAvatar }),
        [profile, profileError, updateAvatar],
    );

    return (
        <UserProfileContext.Provider value={value}>
            {children}
        </UserProfileContext.Provider>
    );
}
