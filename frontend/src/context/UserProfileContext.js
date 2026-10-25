import { createContext, useContext } from "react";

export const UserProfileContext = createContext(null);

export function useUserProfile() {
    return useContext(UserProfileContext);
}
