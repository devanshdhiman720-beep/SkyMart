import { createContext, useState } from "react";

export const Auth = createContext(null);

export const AuthProvider = ({ children }) => {
    const [registeredUsers, setRegisteredUsers] = useState(() => {
        const saved = localStorage.getItem("reg-user");
        return saved ? JSON.parse(saved) : [];
    });

    const [activeUser, setActiveUser] = useState(() => {
        const saved = localStorage.getItem("log-user");
        return saved ? JSON.parse(saved) : undefined;
    });

    return (
        <Auth.Provider
            value={{
                registeredUsers,
                setRegisteredUsers,
                activeUser,
                setActiveUser,
            }}
        >
            {children}
        </Auth.Provider>
    );
};
