import { useContext } from "react";
import { Auth } from "./AuthContext";

export const useAuth = () => {
    const ctx = useContext(Auth);
    if (!ctx) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return ctx;
};
