import { useCallback, useMemo, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { ProgressContext } from "./ProgressContext.js";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export function ProgressProvider({ children }) {
    const { getAccessTokenSilently, isAuthenticated, user } = useAuth0();
    const username = user?.nickname || user?.preferred_username || user?.name || user?.email;
    const [progress, setProgress] = useState(null);
    const [progressError, setProgressError] = useState("");

    const request = useCallback(async (path, options = {}) => {
        const token = await getAccessTokenSilently();
        const response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                ...options.headers,
            },
        });
        const body = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(body.message || "Progress request failed");
        }

        return body;
    }, [getAccessTokenSilently]);

    const loadProgress = useCallback(async (courseId) => {
        if (!isAuthenticated) {
            return null;
        }

        try {
            const body = await request(
                `/api/progress/${courseId}?username=${encodeURIComponent(username)}`,
            );
            setProgress(body.progress);
            setProgressError("");
            return body.progress;
        } catch (error) {
            setProgressError(error.message);
            return null;
        }
    }, [isAuthenticated, request, username]);

    const saveProgress = useCallback(async (courseId, updates) => {
        const body = await request(`/api/progress/${courseId}`, {
            method: "PUT",
            body: JSON.stringify({ ...updates, username }),
        });
        setProgress(body.progress);
        return body.progress;
    }, [request, username]);

    const recordAttempt = useCallback((courseId, taskIndex, attempt) => (
        request(`/api/progress/${courseId}/tasks/${taskIndex}/attempts`, {
            method: "POST",
            body: JSON.stringify({ ...attempt, username }),
        })
    ), [request, username]);

    const resetProgress = useCallback(async () => {
        await request("/api/progress", {
            method: "DELETE",
            body: JSON.stringify({ username }),
        });
        setProgress(null);
        setProgressError("");
    }, [request, username]);

    const value = useMemo(
        () => ({
            progress,
            progressError,
            loadProgress,
            saveProgress,
            recordAttempt,
            resetProgress,
        }),
        [progress, progressError, loadProgress, saveProgress, recordAttempt, resetProgress],
    );

    return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
